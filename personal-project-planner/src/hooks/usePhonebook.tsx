import { useAuth } from '../contexts/AuthContext'
import { usePersons } from '../hooks/usePersons'
import { useProjects } from './useProjects'
import { useNotifications } from '../contexts/NotificationContext'
import { NewProject } from '../types/project'
import axios from 'axios'

interface RegisterData {
  name: string
  email: string
  address: string
  password: string
}

export function usePhonebook() {
  const { user, login, logout, register } = useAuth()
  const { showMessage } = useNotifications()
  const { persons, setPersons, handleDelete, handleUpdate, handleSubmit } =
    usePersons(user)

  const {
    projects,
    handleDelete: handleProjectDelete,
    handleUpdate: handleProjectUpdate,
    handleSubmit: handleProjectSubmit,
  } = useProjects(user)

  // Add project handlers with messages
  const handleProjectDeleteWithMessage = async (id: string) => {
    const projectToDelete = projects.find((p) => p.id === id)
    const deletedName = projectToDelete?.name ?? 'Unknown'

    try {
      await handleProjectDelete(id)
      showMessage(`${deletedName} was deleted`, false)
    } catch {
      showMessage('Failed to delete project.', true)
    }
  }

  const handleProjectUpdateWithMessage = async (
    id: string,
    data: Partial<NewProject>,
  ) => {
    try {
      await handleProjectUpdate(id, data)
      showMessage(`${data.name} was updated`, false)
    } catch {
      showMessage('Failed to update project', true)
    }
  }

  const handleProjectSubmitWithMessage = async (data: NewProject) => {
    try {
      await handleProjectSubmit(data)
      showMessage(`${data.name} was added`, false)
    } catch (error: unknown) {
      let errorMessage = 'An unexpected error occurred.'
      if (axios.isAxiosError(error) && error.response?.data?.error) {
        errorMessage = error.response.data.error.replace(
          'Person Validation failed: ',
          '',
        )
      } else if (axios.isAxiosError(error) && error.message) {
        errorMessage = error.message
      }
      showMessage(errorMessage, true)
    }
  }

  const handleLogin = async (username: string, password: string) => {
    try {
      await login(username, password)
      showMessage('Login Successful', false, 3000)
    } catch {
      showMessage('Wrong credentials', true)
    }
  }

  const handleLogout = () => {
    logout()
    setPersons([])
    showMessage('Logged out successfully', false, 3000)
  }

  const handleRegister = async (data: RegisterData) => {
    try {
      await register(data)
      showMessage('Registration Successful! Please log in', false, 3000)
    } catch (error: unknown) {
      let errorMessage = 'An unexpected error occurred.'
      if (axios.isAxiosError(error) && error.response?.data?.error) {
        errorMessage = error.response.data.error.replace(
          'Person Validation failed: ',
          '',
        )
      } else if (axios.isAxiosError(error) && error.message) {
        errorMessage = error.message
      }
      showMessage(errorMessage, true)
    }
  }

  const handleUpdateWithMessage = async (
    id: string,
    data: { name: string; number: string },
  ) => {
    try {
      await handleUpdate(id, data)
      showMessage(`${data.name} was updated`, false)
    } catch {
      showMessage('Failed to update contact', true)
    }
  }

  const handleSubmitWithMessage = async (data: {
    name: string
    number: string
  }) => {
    try {
      const result = await handleSubmit(data)

      if (result.type === 'update') {
        showMessage(`${data.name} was updated`, false)
      } else {
        showMessage(`${data.name} was added to phonebook`, false)
      }
    } catch (error: unknown) {
      let errorMessage = 'An unexpected error occurred.'
      if (axios.isAxiosError(error) && error.response?.data?.error) {
        errorMessage = error.response.data.error.replace(
          'Person Validation failed: ',
          '',
        )
      } else if (axios.isAxiosError(error) && error.message) {
        errorMessage = error.message
      }
      showMessage(errorMessage, true)
    }
  }

  const handleDeleteWithMessage = async (id: string) => {
    const personToDelete = persons.find((p) => p.id === id)
    const deletedName = personToDelete?.name ?? 'Unknown'

    try {
      await handleDelete(id)
      showMessage(`${deletedName} was removed from the phonebook`, false)
    } catch {
      showMessage(`Failed to delete contact.`, true)
    }
  }

  return {
    persons,
    projects,
    handleLogin,
    handleLogout,
    handleRegister,
    handleUpdateWithMessage,
    handleSubmitWithMessage,
    handleDeleteWithMessage,
    handleProjectDeleteWithMessage,
    handleProjectUpdateWithMessage,
    handleProjectSubmitWithMessage,
  }
}
