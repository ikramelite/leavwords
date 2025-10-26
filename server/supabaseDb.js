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
      .select('id:user_id, api_key, site_key, allowed_domains')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async findUserByApiKey(apiKey) {
    const { data, error } = await supabase
      .from('profiles')
      .select('id:user_id, allowed_domains')
      .eq('api_key', apiKey)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },
  
  async findUserBySiteKey(siteKey) {
    const { data, error } = await supabase
      .from('profiles')
      .select('id:user_id, site_key, allowed_domains')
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
      .select('id:user_id, name, last_name, phone, country, address, company_name, occupation_title, site_key')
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
        show_on_every_page_load: true
      };
    }
    
    return data;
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
        show_on_every_page_load: settingsData.show_on_every_page_load !== false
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
