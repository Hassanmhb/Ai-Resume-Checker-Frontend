import { useContext } from "react"
import { InterviewReport } from "./InterviewContext"
import { getAllInterviews, interviewReportGenerate, interviewReportGenerateById } from "../../services/auth/interviewApi"

export const useInterviewRep=()=>{
   const context= useContext(InterviewReport)
   if(!context){
    return "context not working"
   }
   const {report, setReport, reports, setReports,loading, setLoading}=context

   const generateReportinterview= async({jobDescription,selfDescription,resumeFile})=>{
    setLoading(true)
    try{
    const response= await interviewReportGenerate({jobDescription,selfDescription,resumeFile})
    setReport(response.interviewReportAiModel)
    return response.interviewReportAiModel
    }
    catch(error){
      console.log("error in generating report",error)
      throw error
    }finally{
    setLoading(false)}
   }

   const generateReportinterviewById= async(interviewId)=>{
    setLoading(true)
    try{
    const response= await interviewReportGenerateById(interviewId)
    setReport(response.interviewRepCheck)}
    catch(error){
      return error
    }
    setLoading(false)
   }

   const getAllReportinterview= async()=>{
    setLoading(true)
    try{
    const response= await getAllInterviews()
    setReports(response.getuserReport)
   }catch(error){
      return error
   }finally{
    setLoading(false)
   }}

   return {generateReportinterview,generateReportinterviewById,getAllReportinterview}
}

