import axios from 'axios';


const api=axios.create({
    baseURL: 'http://localhost:3000', 
    withCredentials: true, // Include credentials for cross-origin requests
})



export async function interviewReportGenerate({selfDescription,jobDescription,resumeFile}){

    const formdata=new FormData()
    formdata.append("selfDescription",selfDescription)
    formdata.append("jobDescription",jobDescription)
    formdata.append("resume",resumeFile)

 const response= await api.post("/api/interviewRouter/",formdata,{
        headers:{
            "Content-Type": "multipart/form-data"
        }
    })
    return response.data
}

export async function interviewReportGenerateById(interviewId){
    const response = await api.get(`/api/interviewRouter/${interviewId}`);
    return response.data;
}

export async function getAllInterviews(){
    const response = await api.get("/api/interviewRouter/");
    return response.data;
}


