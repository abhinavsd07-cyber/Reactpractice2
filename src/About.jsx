import React from 'react'

const About = () => {
  return (
    <div className='container d-flex flex-column m-5'>
      <h2>About React ⚛️</h2>
      <p>
        React was developed by <strong>Facebook</strong> (now Meta) and released in 2013.
        It is one of the most popular JavaScript libraries used for building modern,
        interactive user interfaces for web applications.
      </p>
      <p>
        React allows developers to create reusable UI components, manage state effectively,
        and render content dynamically. It is the foundation for powerful frameworks
        like <strong>Next.js</strong> and <strong>React Native</strong>.
      </p>
      <h4>Why Developers Love React:</h4>
      <ul>
        <li>Declarative and easy to debug</li>
        <li>Strong community support</li>
        <li>Reusable components</li>
        <li>Efficient rendering with the Virtual DOM</li>
      </ul>
    </div>
  )
}

export default About
