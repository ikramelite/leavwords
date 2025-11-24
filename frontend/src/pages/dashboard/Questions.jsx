import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Edit, HelpCircle, Plus, Trash2, Crown } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { questions, usage as usageApi } from '@/lib/api'
import { useQuery as useRQ } from '@tanstack/react-query'

const questionSchema = z.object({
  question_text: z.string().min(5, 'Question must be at least 5 characters'),
  placeholder_text: z.string().min(3, 'Placeholder must be at least 3 characters'),
})

export function Questions() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState(null)

  const { data: usageData } = useRQ({ queryKey: ['usage'], queryFn: usageApi.get })

  const { data: questionsData = [], isLoading } = useQuery({
    queryKey: ['questions'],
    queryFn: questions.list,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      question_text: '',
      placeholder_text: '',
    },
  })

  const createMutation = useMutation({
    mutationFn: questions.create,
    onSuccess: () => {
      queryClient.invalidateQueries(['questions'])
      toast({ title: 'Question created successfully' })
      setDialogOpen(false)
      reset()
    },
    onError: (error) => {
      toast({ title: 'Failed to create question', description: error.message, variant: 'destructive' })
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => questions.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['questions'])
      toast({ title: 'Question updated successfully' })
      setDialogOpen(false)
      setEditingQuestion(null)
      reset()
    },
    onError: (error) => {
      toast({ title: 'Failed to update question', description: error.message, variant: 'destructive' })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: questions.delete,
    onSuccess: () => {
      queryClient.invalidateQueries(['questions'])
      toast({ title: 'Question deleted successfully' })
    },
    onError: (error) => {
      toast({ title: 'Failed to delete question', description: error.message, variant: 'destructive' })
    },
  })

  const toggleActiveMutation = useMutation({
    mutationFn: ({ id, is_active }) => questions.update(id, { is_active }),
    onSuccess: () => {
      queryClient.invalidateQueries(['questions'])
    },
    onError: (error) => {
      toast({ title: 'Failed to update question', description: error.message, variant: 'destructive' })
    },
  })

  const handleOpenDialog = (question = null) => {
    if (question) {
      setEditingQuestion(question)
      reset({
        question_text: question.question_text,
        placeholder_text: question.placeholder_text,
      })
    } else {
      setEditingQuestion(null)
      reset({
        question_text: '',
        placeholder_text: '',
      })
    }
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingQuestion(null)
    reset()
  }

  const onSubmit = (data) => {
    if (editingQuestion) {
      updateMutation.mutate({ id: editingQuestion.id, data })
    } else {
      createMutation.mutate(data)
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-muted animate-pulse rounded"></div>
        <div className="grid gap-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-20 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Questions</h1>
          <p className="text-muted-foreground mt-2">
            Manage multiple-choice feedback options
          </p>
        </div>
        <div className="flex items-center gap-2">
          {usageData && usageData.questions && usageData.questions.limit !== null && (questionsData?.length || 0) >= usageData.questions.limit && (
            <Button
              size="sm"
              className="h-8 px-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
              onClick={() => window.location.assign('/dashboard/pricing')}
            >
              <Crown className="h-4 w-4 mr-1" />
              Upgrade
            </Button>
          )}
          <Button onClick={() => handleOpenDialog()} disabled={usageData && usageData.questions && usageData.questions.limit !== null && (questionsData?.length || 0) >= usageData.questions.limit}>
            <Plus className="h-4 w-4 mr-2" />
            Add Question
          </Button>
        </div>
      </div>

      {/* Questions List */}
      <div className="grid gap-4">
        {questionsData.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <HelpCircle className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium mb-2">No questions yet</p>
              <p className="text-muted-foreground text-center max-w-md mb-6">
                Create your first feedback question to start collecting visitor insights
              </p>
              <Button onClick={() => handleOpenDialog()} disabled={usageData && usageData.questions && usageData.questions.limit !== null && (questionsData?.length || 0) >= usageData.questions.limit}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Question
              </Button>
            </CardContent>
          </Card>
        ) : (
          questionsData.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card>
                <CardContent className="p-6">
                  {/* Mobile Layout: Stack vertically */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    {/* Question Text */}
                    <p className="text-base sm:text-lg font-medium leading-relaxed flex-1">
                      {question.question_text}
                    </p>
                    
                    {/* Controls Row */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <Label htmlFor={`active-${question.id}`} className="text-sm font-normal">
                        Active
                      </Label>
                      <Switch
                        id={`active-${question.id}`}
                        checked={question.is_active}
                        onCheckedChange={(checked) =>
                          toggleActiveMutation.mutate({ id: question.id, is_active: checked })
                        }
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleOpenDialog(question)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this question?')) {
                            deleteMutation.mutate(question.id)
                          }
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingQuestion ? 'Edit Question' : 'Add New Question'}</DialogTitle>
            <DialogDescription>
              Create a multiple-choice option that visitors can select
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="question_text">Question Text</Label>
              <Textarea
                id="question_text"
                placeholder="What stopped you from completing your purchase?"
                {...register('question_text')}
              />
              {errors.question_text && (
                <p className="text-sm text-destructive">{errors.question_text.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="placeholder_text">Placeholder Text</Label>
              <Input
                id="placeholder_text"
                placeholder="Tell us more..."
                {...register('placeholder_text')}
              />
              {errors.placeholder_text && (
                <p className="text-sm text-destructive">{errors.placeholder_text.message}</p>
              )}
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseDialog}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {editingQuestion ? 'Update' : 'Create'} Question
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

