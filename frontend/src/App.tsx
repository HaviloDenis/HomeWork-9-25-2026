import { Header } from './components/Header'
import { RegisterForm } from './components/RegisterForm'
import { LoginForm } from './components/LoginForm'
import './App.css'
import { PostList } from './components/PostList'
import { useGetMeQuery, useGetPostsQuery, useLogoutMutation } from './api/baseApi'

function App() {
  const { data: posts = [], isLoading, isError } = useGetPostsQuery()
  const { data: user } = useGetMeQuery()
  const [logout] = useLogoutMutation()

  return (
    <main>
      <Header title='Forum Posts' description='first react project' />
      {user ? (
        <div className="user-info">
          <span>Logged in as: <strong>{user.email}</strong></span>
          <button type="button" onClick={() => logout()} className="logout-btn">Logout</button>
        </div>
      ) : (
        <div className="auth-container">
          <RegisterForm />
          <LoginForm />
        </div>
      )}
      {isLoading && <p>Loading posts...</p>}
      {isError && <p>Failed to load posts</p>}
      {!isLoading && !isError && (
        posts.length > 0
          ? <PostList posts={posts} />
          : <p>No posts found</p>
      )}
    </main>
  )
}

export default App
