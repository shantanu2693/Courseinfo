import { useState } from 'react'

const StatisticLine = ({ text, value }) => {
  return (
    <table>
      <tbody>
        <tr>
          <td>{text}</td>
          <td>{value}</td>
        </tr>
      </tbody>
    </table>
  )
}

const Statistics = ({ good, neutral, bad }) => {
  return (
    <div>
      <StatisticLine text="good" value={good} />
      <StatisticLine text="neutral" value={neutral} />
      <StatisticLine text="bad" value={bad} />
      <StatisticLine text="total" value={good + neutral + bad} />
      <StatisticLine text="average" value={(good - bad) / (good + neutral + bad)} />
      <StatisticLine text="positive" value={(good / (good + neutral + bad)) * 100} />
    </div>
  )
}

const Button = ({ text, onClick }) => {
  return (
    <button onClick={onClick}>{text}</button>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [feedbackGiven, setFeedbackGiven] = useState(false)

  return (
    <div>
      <h2>give feedback</h2>
      <Button text="good" onClick={() => {
        setGood(good + 1)
        setFeedbackGiven(true)
      }} />
      <Button text="neutral" onClick={() => {
        setNeutral(neutral + 1)
        setFeedbackGiven(true)
      }} />
      <Button text="bad" onClick={() => {
        setBad(bad + 1)
        setFeedbackGiven(true)
      }} />

      <h2>statistics</h2>
      {feedbackGiven ? <Statistics good={good} neutral={neutral} bad={bad} /> : <p>No feedback given</p>}
    </div>
  )
}

export default App