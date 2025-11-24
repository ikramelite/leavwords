const { getSupabaseClient } = require('./supabaseClient');
const { v4: uuidv4 } = require('uuid');

const supabase = getSupabaseClient();

const supabaseDb = {
  // Profile operations
  async ensureProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('user_id')
      .eq('user_id', userId)
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    if (!data) {
      const { error: insertError } = await supabase
        .from('profiles')
        .insert([{ user_id: userId }]);
      if (insertError) throw insertError;
    }
    return { user_id: userId };
  },

  async findUserById(userId) { // backward-compatible name
    const { data, error } = await supabase
      .from('profiles')
      .select('id:user_id, api_key, site_key, allowed_domains, plan_tier')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async findUserByApiKey(apiKey) {
    const { data, error } = await supabase
      .from('profiles')
      .select('id:user_id, allowed_domains, plan_tier')
      .eq('api_key', apiKey)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },
  
  async findUserBySiteKey(siteKey) {
    const { data, error } = await supabase
      .from('profiles')
      .select('id:user_id, site_key, allowed_domains, plan_tier')
      .eq('site_key', siteKey)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },
  
  async updateAllowedDomains(userId, domains) {
    const { error } = await supabase
      .from('profiles')
      .update({ allowed_domains: domains })
      .eq('user_id', userId);

    if (error) throw error;
    return { rowCount: 1 };
  },
  
  // Password updates are handled by Supabase Auth; no DB update needed

  async updateUserProfile(userId, profileData) {
    const allowedFields = ['name', 'last_name', 'phone', 'country', 'address', 'company_name', 'occupation_title'];
    const updateData = {};
    
    for (const field of allowedFields) {
      if (profileData[field] !== undefined) {
        updateData[field] = profileData[field];
      }
    }

    const { data, error } = await supabase
      .from('profiles')
      .update(updateData)
      .eq('user_id', userId)
      .select('id:user_id, name, last_name, phone, country, address, company_name, occupation_title, api_key, site_key')
      .single();

    if (error) throw error;
    return data;
  },

  async getUserProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('id:user_id, name, last_name, phone, country, address, company_name, occupation_title, site_key, plan_tier')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async regenerateApiKey(userId) {
    const newApiKey = uuidv4();
    const { data, error } = await supabase
      .from('profiles')
      .update({ api_key: newApiKey })
      .eq('user_id', userId)
      .select('api_key')
      .single();

    if (error) throw error;
    return data.api_key;
  },

  // Questions operations
  async listQuestions(userId) {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async createQuestion(userId, questionData) {
    const { data, error } = await supabase
      .from('questions')
      .insert([{
        user_id: userId,
        question_text: questionData.question_text,
        placeholder_text: questionData.placeholder_text,
        question_type: questionData.question_type || 'multiple',
        is_active: questionData.is_active !== undefined ? questionData.is_active : true
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateQuestion(questionId, userId, questionData) {
    const { data, error } = await supabase
      .from('questions')
      .update({
        question_text: questionData.question_text,
        placeholder_text: questionData.placeholder_text,
        question_type: questionData.question_type,
        is_active: questionData.is_active
      })
      .eq('id', questionId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteQuestion(questionId, userId) {
    const { error } = await supabase
      .from('questions')
      .delete()
      .eq('id', questionId)
      .eq('user_id', userId);

    if (error) throw error;
    return { rowCount: 1 };
  },

  // Feedback operations
  async listFeedback(userId) {
    const { data, error } = await supabase
      .from('feedback')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async countFeedbackThisMonth(userId) {
    const now = new Date();
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 0, 0, 0));
    const nextMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1, 0, 0, 0));

    const { count, error } = await supabase
      .from('feedback')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .gte('created_at', monthStart.toISOString())
      .lt('created_at', nextMonthStart.toISOString());

    if (error) throw error;
    return count || 0;
  },

  async createFeedback(userId, feedbackData) {
    const { data, error } = await supabase
      .from('feedback')
      .insert([{
        user_id: userId,
        content: feedbackData.content,
        page_url: feedbackData.page_url,
        selected_questions: feedbackData.selected_questions || []
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Support tickets
  async createSupportTicket(userId, ticketData) {
    const { data, error } = await supabase
      .from('support_tickets')
      .insert([
        {
          user_id: userId,
          subject: ticketData.subject,
          category: ticketData.category,
          priority: ticketData.priority,
          message: ticketData.message,
          status: ticketData.status || 'open',
        },
      ])
      .select('id, user_id, subject, category, priority, status, created_at')
      .single();

    if (error) throw error;
    return data;
  },

  // Settings operations
  async getSettings(userId) {
    const { data, error } = await supabase
      .from('settings')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    
    // Return default if not found
    if (!data) {
      return {
        survey_question: 'What stopped you from completing your purchase/signup today?',
        placeholder_text: 'Your feedback is valuable...',
        close_button_enabled: false,
        close_button_behavior: 'simple',
        close_button_delay: 5,
        show_on_every_page_load: true,
        // Design defaults
        primary_color: '#4F46E5',
        background_color: '#ffffff',
        text_color: '#111827',
        button_color: '#4F46E5',
        font_family: 'Inter',
        popup_border_radius: 4,
        custom_css: ''
      };
    }
    
    // Ensure design fields have sensible defaults if null
    return {
      ...data,
      primary_color: data.primary_color || '#4F46E5',
      background_color: data.background_color || '#ffffff',
      text_color: data.text_color || '#111827',
      button_color: data.button_color || '#4F46E5',
      font_family: data.font_family || 'Inter',
      popup_border_radius: data.popup_border_radius ?? 4,
      custom_css: data.custom_css || ''
    };
  },

  async upsertSettings(userId, settingsData) {
    // First, try to get existing settings
    const { data: existing } = await supabase
      .from('settings')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (existing) {
      // Update existing settings
      const updateData = {};
      if (settingsData.survey_question !== undefined) updateData.survey_question = settingsData.survey_question;
      if (settingsData.placeholder_text !== undefined) updateData.placeholder_text = settingsData.placeholder_text;
      if (settingsData.close_button_enabled !== undefined) updateData.close_button_enabled = settingsData.close_button_enabled;
      if (settingsData.close_button_behavior !== undefined) updateData.close_button_behavior = settingsData.close_button_behavior;
      if (settingsData.close_button_delay !== undefined) updateData.close_button_delay = settingsData.close_button_delay;
      if (settingsData.show_on_every_page_load !== undefined) updateData.show_on_every_page_load = settingsData.show_on_every_page_load;
      // Design fields
      if (settingsData.primary_color !== undefined) updateData.primary_color = settingsData.primary_color;
      if (settingsData.background_color !== undefined) updateData.background_color = settingsData.background_color;
      if (settingsData.text_color !== undefined) updateData.text_color = settingsData.text_color;
      if (settingsData.button_color !== undefined) updateData.button_color = settingsData.button_color;
      if (settingsData.font_family !== undefined) updateData.font_family = settingsData.font_family;
      if (settingsData.popup_border_radius !== undefined) updateData.popup_border_radius = settingsData.popup_border_radius;
      if (settingsData.custom_css !== undefined) updateData.custom_css = settingsData.custom_css;

      const { data, error } = await supabase
        .from('settings')
        .update(updateData)
        .eq('user_id', userId)
        .select('*')
        .single();

      if (error) throw error;
      return data;
    } else {
      // Insert new settings
      const insertData = {
        user_id: userId,
        survey_question: settingsData.survey_question || 'What stopped you from completing your purchase/signup today?',
        placeholder_text: settingsData.placeholder_text || 'Your feedback is valuable...',
        close_button_enabled: settingsData.close_button_enabled || false,
        close_button_behavior: settingsData.close_button_behavior || 'simple',
        close_button_delay: settingsData.close_button_delay || 5,
        show_on_every_page_load: settingsData.show_on_every_page_load !== false,
        // Design fields
        primary_color: settingsData.primary_color || '#4F46E5',
        background_color: settingsData.background_color || '#ffffff',
        text_color: settingsData.text_color || '#111827',
        button_color: settingsData.button_color || '#4F46E5',
        font_family: settingsData.font_family || 'Inter',
        popup_border_radius: settingsData.popup_border_radius ?? 4,
        custom_css: settingsData.custom_css || ''
      };

      const { data, error } = await supabase
        .from('settings')
        .insert([insertData])
        .select('*')
        .single();

      if (error) throw error;
      return data;
    }
  }
};

module.exports = supabaseDb;
