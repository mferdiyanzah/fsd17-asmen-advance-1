import { useEffect, useState } from 'react'
import axiosClient from './services/api';
import { Button, Card, Input, message, Modal, Space, Spin } from 'antd';

function App() {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCourseName, setNewCourseName] = useState('')
  const [newCourseDesc, setNewCourseDesc] = useState('')
  const [selectedId, setSelectedId] = useState()

  useEffect(() => {
    getCourses();
  }, [])

  useEffect(() => {
    if (!isModalOpen) {
      setNewCourseDesc('')
      setNewCourseName('')
    }
  }, [isModalOpen])

  const getCourses = async () => {
    try {
      setIsLoading(true);
      const response = await axiosClient.get('/courses');
      setCourses(response.data)
      message.success('Succesfully loaded')
    } catch (err) {
      console.error(err)
      message.error('Something bad happened')
    } finally {
      setIsLoading(false)
    }
  }

  /*
    {
      name: "",
      avatar: "",
      description: ""
    }
  */
  const createCourse = async (course) => {
    try {
      setIsLoading(true);
      const response = await axiosClient.post('/courses', course);
      getCourses()
      message.success('Succesfully added')
    } catch (err) {
      console.error(err)
      message.error('Something bad happened')
    } finally {
      setIsLoading(false)
      setIsModalOpen(false)
      setNewCourseDesc('')
      setNewCourseName('')
    }
  }

  const updateCourse = async (course) => {
    try {
      setIsLoading(true);
      const response = await axiosClient.put('/courses/' + selectedId, course);
      getCourses()
      message.success('Succesfully added')
    } catch (err) {
      console.error(err)
      message.error('Something bad happened')
    } finally {
      setIsLoading(false)
      setIsModalOpen(false)
      setNewCourseDesc('')
      setNewCourseName('')
      setSelectedId(null)
    }
  }

  const deleteCourse = async (id) => {

    try {
      setIsLoading(true);
      const response = await axiosClient.delete('/courses/' + id);
      getCourses()
      message.success(`Succesfully deleted`)
    } catch (err) {
      console.error(err)
      message.error('Something bad happened')
    } finally {
      setIsLoading(false)
      setIsModalOpen(false)
      setNewCourseDesc('')
      setNewCourseName('')
      setSelectedId(null)
    }
  }

  const onAddCourse = () => {
    setIsModalOpen(true);
  }

  const onEditCourse = (course) => {
    setNewCourseName(course.name)
    setNewCourseDesc(course.description)
    setSelectedId(course.id)
    setIsModalOpen(true)
  }

  const onDeleteCourse = (id) => {
    Modal.confirm({
      title: 'Are you sure delete this data?',
      onOk: () => deleteCourse(id)
    })
  }

  return (
    <Space vertical>
      {
        isLoading ? <Spin /> : null
      }
      <Button onClick={onAddCourse}>Add</Button>
      <Space vertical size={16}>
        {
          courses
            .map(course =>
              <Card title={course.name}>
                <p>
                  {course.description}
                </p>
                <Space>
                  <Button 
                    color="cyan" 
                    variant='solid' 
                    onClick={() => onEditCourse(course)}
                  >Edit</Button>

                  <Button 
                    color="red" 
                    variant='solid' 
                    onClick={() => onDeleteCourse(course.id)}
                  >Delete</Button>
                </Space>
              </Card>

            )
        }
      </Space>

      <Modal
        title={`${newCourseName ? 'Edit' : 'New'} Course Modal`}
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={null}
        onCancel={() => {
          setIsModalOpen(false)
          setNewCourseName('')
          setNewCourseDesc('')
        }}
        footer={null}
      >
        <Space vertical>
          <Input
            type='text'
            placeholder='Please input course name' onChange={
              (e) => {
                setNewCourseName(e.target.value)
              }
            }
            defaultValue={newCourseName}
          />
          <Input
            type='text'
            defaultValue={newCourseDesc}
            placeholder='Please input course description'
            onChange={
              (e) => setNewCourseDesc(e.target.value)
            }
          />
          <Button
            type='primary'
            onClick={() => {
              const newCourse = {
                name: newCourseName,
                description: newCourseDesc
              }
              if (selectedId) updateCourse(newCourse)
              else createCourse(newCourse)
            }}>
            {selectedId ? 'Edit ' : 'Add '}Course 
          </Button>
        </Space>
      </Modal>
    </Space>
  )
}

export default App
