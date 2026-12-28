import {  createContext, useState } from "react";

export const InterviewReport=createContext()

 export const InterviewContext=({children})=>{
const [report, setReport] = useState(null)
const [reports, setReports] = useState([])
const [loading, setLoading] = useState(false)

return(
    <InterviewReport.Provider value={{report, setReport, reports, setReports,loading, setLoading}}>
    {children}
    </InterviewReport.Provider>)
}