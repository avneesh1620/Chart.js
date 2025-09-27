import React from 'react'
import { Chart as ChartJS } from 'chart.js/auto'
import { Bar, Doughnut } from 'react-chartjs-2'
import { barData } from './assets/sourceData'

const App = () => {
  return (
    <>
      <div className='min-h-screen bg-black flex justify-center items-center'>
        <div className='w-100 h-100 bg-white'>
          <Bar data={{
            labels: barData.map((data) => data.label),
            datasets: [
              {
                label: "Profit",
                data: barData.map((data) => data.value),
                backgroundColor: [
                  "rgba(43,63,229,0.8)",
                  "rgba(250,192,19,0.8)",
                  "rgba(253,135,135,0.8)",
                ]
              }
            ]
          }} />

          {/* <Doughnut data={{
            labels: barData.map((data) => data.label),
            datasets: [
              {
                label: "Profit",
                data: barData.map((data) => data.value),
                backgroundColor: [
                  "rgba(43,63,229,0.8)",
                  "rgba(250,192,19,0.8)",
                  "rgba(253,135,135,0.8)",
                ]
              }
            ]
          }} /> */}
        </div>
      </div>
    </>
  )
}

export default App