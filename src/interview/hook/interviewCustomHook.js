import { useContext } from "react"
import { InterviewReport } from "./InterviewContext"
import { getAllInterviews, interviewReportGenerate, interviewReportGenerateById } from "../../services/auth/interviewApi"

export const useInterviewRep=(req,res)=>{
   const context= useContext(InterviewReport)
   if(!context){
    return "context not working"
   }
   const {report, setReport, reports, setReports,loading, setLoading}=req.body

   const generateReportinterview=({jobDescription,selfDescription,resumeFile})=>{
    setLoading(true)
    try{
    const response= interviewReportGenerate({jobDescription,selfDescription,resumeFile})
    setReport(response)
    }
    catch(error){
      return error
    }finally{
    setLoading(false)}
   }

   const generateReportinterviewById=(interviewId)=>{
    setLoading(true)
    try{
    const response= interviewReportGenerateById(interviewId)
    setReport(response.InterviewReport)}
    catch(error){
      return error
    }
    setLoading(false)
   }

   const getAllReportinterview=()=>{
    setLoading(true)
    try{
    const response= getAllInterviews()
    setReports(response.InterviewReport)
   }catch(error){
      return error
   }finally{
    setLoading(false)
   }}

   return {generateReportinterview,generateReportinterviewById,getAllReportinterview}
}

