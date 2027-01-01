import { useContext } from "react";
import { InterviewReport } from "./InterviewContext";
import {
  getAllInterviews,
  interviewReportGenerate,
  interviewReportGenerateById,
} from "../../services/auth/interviewApi";

export const useInterviewRep = () => {
  const context = useContext(InterviewReport);

  // Guard check in case hook is used outside InterviewReport provider
  if (!context) {
    throw new Error("useInterviewRep must be used inside InterviewReport Provider");
  }

  const { report, setReport, reports, setReports, loading, setLoading } = context;

  // 1. Generate a new AI interview report and save it in state
  const generateReportinterview = async ({
    jobDescription,
    selfDescription,
    resumeFile,
  }) => {
    setLoading(true);
    try {
      const response = await interviewReportGenerate({
        jobDescription,
        selfDescription,
        resumeFile,
      });

      const createdReport = response?.interviewReportAiModel || null;
      setReport(createdReport);
      return createdReport;
    } catch (error) {
      console.error("Error generating report:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // 2. Fetch a single saved report by its ID (used when opening from My Reports or reloading)
  const generateReportinterviewById = async (interviewId) => {
    setLoading(true);
    setReport(null); // Clear previous report before loading the new one
    try {
      const response = await interviewReportGenerateById(interviewId);

      // Save the fetched report (matches backend key: interviewRepCheck)
      setReport(response?.interviewRepCheck || null);
      return response?.interviewRepCheck || null;
    } catch (error) {
      console.error(
        "Error fetching report by ID:",
        error?.response?.data || error.message
      );
      setReport(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // 3. Fetch all saved reports for the logged-in user
  const getAllReportinterview = async () => {
    setLoading(true);
    try {
      const response = await getAllInterviews();

      // Save the list safely (matches backend key: getuserReport)
      setReports(response?.getuserReport || []);
      return response?.getuserReport || [];
    } catch (error) {
      console.error(
        "Error fetching all reports:",
        error?.response?.data || error.message
      );
      setReports([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    report,
    reports,
    loading,
    generateReportinterview,
    generateReportinterviewById,
    getAllReportinterview,
  };
};