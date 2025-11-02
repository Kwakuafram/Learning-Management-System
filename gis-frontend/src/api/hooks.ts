import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from './axios'

// Students
export function useStudents(params: any = {}) {
  return useQuery({
    queryKey: ['students', params],
    queryFn: async () => (await api.get('/students', { params })).data,
  })
}

// Attendance bulk
export function useBulkAttendance() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: { classId: string; rows: any[] }) => api.post(`/attendance/class/${payload.classId}/take`, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['attendance'] }),
  })
}