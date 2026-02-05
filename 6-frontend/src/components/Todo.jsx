import { useEffect, useState, useRef } from 'react'
import API from './../api'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { PlusCircle, Trash2, ClipboardList, Loader2, Calendar, Target } from 'lucide-react'
import './Todo.css'
import SplashCursor from './SplashCursor'



const TodoApp = () => {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const containerRef = useRef(null)
  const shape1Ref = useRef(null)
  const shape2Ref = useRef(null)
  const shape3Ref = useRef(null)

  useEffect(() => {
    // GSAP Background Parallax & Floating
    const ctx = gsap.context(() => {
      // Continuous floating animation
      gsap.to(shape1Ref.current, {
        x: '+=100', y: '+=50', duration: 15, repeat: -1, yoyo: true, ease: 'sine.inOut'
      })
      gsap.to(shape2Ref.current, {
        x: '-=80', y: '+=120', duration: 20, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2
      })
      gsap.to(shape3Ref.current, {
        x: '+=150', y: '-=100', duration: 25, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1
      })

      // Mouse Parallax Effect
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e
        const xPos = (clientX / window.innerWidth - 0.5)
        const yPos = (clientY / window.innerHeight - 0.5)

        gsap.to(shape1Ref.current, { x: xPos * 100, y: yPos * 100, duration: 1, ease: 'power2.out' })
        gsap.to(shape2Ref.current, { x: xPos * -150, y: yPos * -150, duration: 1.2, ease: 'power2.out' })
        gsap.to(shape3Ref.current, { x: xPos * 200, y: yPos * 200, duration: 1.5, ease: 'power2.out' })
      }

      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }, containerRef)

    return () => ctx.revert()
  }, [])

  // Fetch Todos
  const fetchTodos = async () => {
    setLoading(true)
    try {
      const res = await API.get('/Todos')
      setTodos(res.data.data || [])
    } catch (err) {
      console.error('Error fetching todos:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  // Add Todo
  const addTodo = async (e) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return

    setIsSubmitting(true)
    try {
      await API.post('/Create', {
        title,
        description,
      })

      setTitle('')
      setDescription('')
      fetchTodos()
    } catch (err) {
      console.error('Error adding todo:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Delete Todo
  const deleteTodo = async (id) => {
    try {
      await API.delete(`/Delete/${id}`)
      setTodos(todos.filter(t => t._id !== id))
    } catch (err) {
      console.error('Error deleting todo:', err)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { scale: 0.8, opacity: 0, rotateX: -15 },
    visible: {
      scale: 1,
      opacity: 1,
      rotateX: 0,
      transition: { type: 'spring', stiffness: 260, damping: 20 }
    },
    exit: {
      scale: 0.5,
      opacity: 0,
      filter: 'blur(10px)',
      transition: { duration: 0.3 }
    }
  }

  return (
    <>
      <div className="todo-page-wrapper" ref={containerRef}>
        {/* GSAP Animated Background Shapes */}
        <div className="gsap-bg-container">
          <div ref={shape1Ref} className="bg-shape shape-1" style={{ top: '10%', left: '10%' }}></div>
          <div ref={shape2Ref} className="bg-shape shape-2" style={{ bottom: '15%', right: '10%' }}></div>
          <div ref={shape3Ref} className="bg-shape shape-3" style={{ top: '40%', right: '25%' }}></div>
        </div>

        {/* Gamified Background Elements */}
        <div className="mesh-background"></div>

        {/* Neon Rings */}
        <div className="neon-ring" style={{ width: '300px', height: '300px', top: '-150px', left: '-100px' }}></div>
        <div className="neon-ring" style={{ width: '200px', height: '200px', bottom: '10%', right: '-50px', borderColor: 'var(--accent)' }}></div>

        <div className="floating-particles">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * (window.innerHeight || 800),
                scale: Math.random() * 2,
                opacity: 0
              }}
              animate={{
                y: [null, -500],
                opacity: [0, 0.4, 0]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                width: Math.random() * 4 + 2 + 'px',
                height: Math.random() * 4 + 2 + 'px',
              }}
            />
          ))}
        </div>

        <motion.div
          className="todo-container"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          <div className="todo-left-panel">
            <header className="todo-header">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              >
                <h1>
                  <Target size={40} className="header-icon" style={{ color: 'var(--accent)' }} /> TaskMaster
                </h1>
              </motion.div>
              <p className="glow-text">DOMINATE YOUR DAILY MISSIONS</p>
            </header>

            <motion.form
              onSubmit={addTodo}
              className="todo-form-glass"
              whileHover={{ boxShadow: "0 0 25px var(--primary-glow)" }}
            >
              <div className="input-group">
                <input
                  className="todo-input"
                  type="text"
                  placeholder="Task Objective..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  maxLength={50}
                />
              </div>

              <div className="input-group">
                <textarea
                  className="todo-input"
                  placeholder="Detailed Mission Specs..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  maxLength={200}
                  rows={4}
                  style={{ resize: 'none' }}
                />
              </div>

              <motion.button
                type="submit"
                className="add-btn"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    <PlusCircle size={20} /> Deploy Mission
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>

          <div className="todo-right-panel">
            <div className="todo-list-container">
              {loading && todos.length === 0 ? (
                <div className="empty-state">
                  <Loader2 className="animate-spin" size={40} color="var(--primary)" />
                  <p>Establishing Secure Link...</p>
                </div>
              ) : (
                <motion.div
                  className="todo-list"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <AnimatePresence mode="popLayout">
                    {todos.map((todo) => (
                      <motion.div
                        key={todo._id}
                        className="todo-card"
                        variants={itemVariants}
                        layout
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        whileHover={{ scale: 1.02, x: 5 }}
                      >
                        <div className="todo-content">
                          <h3 className="todo-title">{todo.title}</h3>
                          <p className="todo-description">{todo.description}</p>
                          <div className="todo-footer">
                            <span className="todo-date">
                              <Calendar size={12} style={{ marginRight: '4px' }} />
                              {new Date(todo.createdAt).toLocaleDateString()}
                            </span>
                            <span className="status-badge">ONLINE</span>
                          </div>
                        </div>
                        <motion.button
                          className="delete-btn"
                          onClick={() => deleteTodo(todo._id)}
                          whileHover={{ scale: 1.2, rotate: 90 }}
                          whileTap={{ scale: 0.8 }}
                        >
                          <Trash2 size={18} />
                        </motion.button>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {!loading && todos.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="empty-state"
                    >
                      <p>All sectors clear. Awaiting new orders. 🏆</p>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </>
  )
}

export default TodoApp