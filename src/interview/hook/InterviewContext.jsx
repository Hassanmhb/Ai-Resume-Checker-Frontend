import { Children, createContext, useState } from "react";

export const InterviewReport=createContext()

 export const InterviewContext=({Children})=>{
const [report, setReport] = useState(null)
const [reports, setReports] = useState([])
const [loading, setLoading] = useState(false)

return(
    <InterviewReport.Provider value={{report, setReport, reports, setReports,loading, setLoading}}>
    {Children}
    </InterviewReport.Provider>)
}