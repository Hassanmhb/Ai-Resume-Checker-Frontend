import { useContext } from "react"
import { InterviewReport } from "./InterviewContext"

const useInterviewRep=(req,res)=>{
   const context= useContext(InterviewReport)
   if(!context){
    return "context not working"
   }

   const {report, setReport, reports, setReports,loading, setLoading}=req.body
}