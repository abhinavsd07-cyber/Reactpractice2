import React from 'react'

const Components = () => {
  return (
    <div>
      <div className='container mt-5 '>
      <h2>React Components</h2>
      <p>Components are the building blocks of React applications.</p>
      <p>They can be functional or class-based, and reusable across your app.</p>
      <h5>Example:</h5>
      <pre>
        {`function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}`}
      </pre>
    </div>
    </div>
  )
}

export default Components
