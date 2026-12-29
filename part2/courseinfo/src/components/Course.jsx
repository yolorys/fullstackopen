const Course = ({ course }) => {
  return (
    <>
      <Header course = {course} />
      <Content course = {course} />
      <Total course = {course} />
    </>
  )
}

const Header = ({ course }) => {
  return <h1>{course.name}</h1>
}

const Content = ({ course }) => {
  return course.parts.map(part =>
           <Part key = {part.id} part = {part.name} exercises = {part.exercises} />
           )
}

const Total = ({ course }) => {
  const exercisesList = course.parts.map(part => part.exercises)
  return <p>{"Number of exercises"} {exercisesList.reduce((accumulator, current) => accumulator + current)}</p>
}

const Part = ({ part, exercises }) => {
  return <p>{part} {exercises}</p>
}

export default Course