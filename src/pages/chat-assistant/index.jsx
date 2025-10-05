import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import ReportContextPanel from './components/ReportContextPanel';
import ChatMessage from './components/ChatMessage';
import SuggestedQuestions from './components/SuggestedQuestions';
import ChatInput from './components/ChatInput';
import ConversationHistory from './components/ConversationHistory';
import Icon from '../../components/AppIcon';

const ChatAssistant = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef(null);

  // Mock medical reports data
  const mockReports = [
    {
      id: "report-1",
      name: "Complete Blood Count - January 2025",
      uploadDate: "2025-01-15T10:30:00Z",
      extractedData: [
        {
          parameter: "Hemoglobin",
          value: "14.2",
          unit: "g/dL",
          normalRange: "12.0-15.5",
          status: "Normal"
        },
        {
          parameter: "Total Cholesterol",
          value: "245",
          unit: "mg/dL",
          normalRange: "<200",
          status: "High"
        },
        {
          parameter: "HDL Cholesterol",
          value: "38",
          unit: "mg/dL",
          normalRange: ">40",
          status: "Low"
        },
        {
          parameter: "LDL Cholesterol",
          value: "165",
          unit: "mg/dL",
          normalRange: "<100",
          status: "High"
        },
        {
          parameter: "White Blood Cells",
          value: "7.2",
          unit: "K/uL",
          normalRange: "4.5-11.0",
          status: "Normal"
        },
        {
          parameter: "Platelets",
          value: "285",
          unit: "K/uL",
          normalRange: "150-450",
          status: "Normal"
        }
      ]
    },
    {
      id: "report-2",
      name: "Lipid Panel - December 2024",
      uploadDate: "2024-12-20T14:15:00Z",
      extractedData: [
        {
          parameter: "Total Cholesterol",
          value: "220",
          unit: "mg/dL",
          normalRange: "<200",
          status: "High"
        },
        {
          parameter: "HDL Cholesterol",
          value: "45",
          unit: "mg/dL",
          normalRange: ">40",
          status: "Normal"
        },
        {
          parameter: "LDL Cholesterol",
          value: "145",
          unit: "mg/dL",
          normalRange: "<100",
          status: "High"
        },
        {
          parameter: "Triglycerides",
          value: "180",
          unit: "mg/dL",
          normalRange: "<150",
          status: "High"
        }
      ]
    },
    {
      id: "report-3",
      name: "Thyroid Function Test - November 2024",
      uploadDate: "2024-11-10T09:45:00Z",
      extractedData: [
        {
          parameter: "TSH",
          value: "2.8",
          unit: "mIU/L",
          normalRange: "0.4-4.0",
          status: "Normal"
        },
        {
          parameter: "Free T4",
          value: "1.2",
          unit: "ng/dL",
          normalRange: "0.8-1.8",
          status: "Normal"
        },
        {
          parameter: "Free T3",
          value: "3.1",
          unit: "pg/mL",
          normalRange: "2.3-4.2",
          status: "Normal"
        }
      ]
    }
  ];

  // Mock conversation history
  const mockConversations = [
    {
      id: "conv-1",
      title: "Cholesterol Analysis Discussion",
      reportName: "Complete Blood Count - January 2025",
      reportId: "report-1",
      lastMessage: "Based on your results, I recommend discussing dietary changes with your doctor...",
      lastUpdated: "2025-01-15T15:30:00Z",
      messageCount: 8
    },
    {
      id: "conv-2",
      title: "Thyroid Function Questions",
      reportName: "Thyroid Function Test - November 2024",
      reportId: "report-3",
      lastMessage: "Your thyroid function appears normal. The TSH and T4 levels are within range...",
      lastUpdated: "2024-11-10T16:20:00Z",
      messageCount: 5
    }
  ];

  // Simulated AI response function
  const getRAGResponse = async (question, reportData) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));

    const responses = {
      cholesterol: `Based on your recent blood work, your total cholesterol level of ${reportData?.find(d => d?.parameter === 'Total Cholesterol')?.value || 'N/A'} mg/dL is above the recommended level of <200 mg/dL.\n\nYour HDL (good cholesterol) is ${reportData?.find(d => d?.parameter === 'HDL Cholesterol')?.value || 'N/A'} mg/dL, which is ${reportData?.find(d => d?.parameter === 'HDL Cholesterol')?.status === 'Low' ? 'below' : 'within'} the healthy range. Your LDL (bad cholesterol) is ${reportData?.find(d => d?.parameter === 'LDL Cholesterol')?.value || 'N/A'} mg/dL.\n\nI recommend discussing lifestyle modifications such as dietary changes, regular exercise, and possibly medication with your healthcare provider.`,
      
      hemoglobin: `Your hemoglobin level of ${reportData?.find(d => d?.parameter === 'Hemoglobin')?.value || 'N/A'} g/dL is ${reportData?.find(d => d?.parameter === 'Hemoglobin')?.status === 'Normal' ? 'within the normal range' : 'outside the normal range'} of 12.0-15.5 g/dL.\n\nHemoglobin is crucial for carrying oxygen throughout your body. ${reportData?.find(d => d?.parameter === 'Hemoglobin')?.status === 'Normal' ? 'Your levels indicate good oxygen-carrying capacity.' : 'Abnormal levels may indicate anemia or other blood disorders that should be evaluated by your doctor.'}`,
      
      trends: `Comparing your current results with previous reports:\n\n• Total Cholesterol: Increased from 220 mg/dL (Dec 2024) to ${reportData?.find(d => d?.parameter === 'Total Cholesterol')?.value || 'N/A'} mg/dL (current)\n• HDL Cholesterol: Decreased from 45 mg/dL to ${reportData?.find(d => d?.parameter === 'HDL Cholesterol')?.value || 'N/A'} mg/dL\n• LDL Cholesterol: Increased from 145 mg/dL to ${reportData?.find(d => d?.parameter === 'LDL Cholesterol')?.value || 'N/A'} mg/dL\n\nThese trends suggest your cardiovascular risk profile may be worsening. Please discuss these changes with your healthcare provider.`,
      
      lifestyle: `Based on your current results, here are some lifestyle recommendations:\n\n🥗 **Dietary Changes:**\n• Reduce saturated and trans fats\n• Increase fiber intake with whole grains, fruits, and vegetables\n• Choose lean proteins like fish and poultry\n• Limit processed foods and added sugars\n\n🏃 **Physical Activity:**\n• Aim for 150 minutes of moderate aerobic activity weekly\n• Include strength training exercises twice per week\n• Take regular walks after meals\n\n💤 **Other Factors:**\n• Maintain healthy sleep patterns (7-9 hours nightly)\n• Manage stress through relaxation techniques\n• Avoid smoking and limit alcohol consumption\n\nAlways consult with your healthcare provider before making significant lifestyle changes.`,
      
      priority: `Based on your current results, here are the values that require attention:\n\n🔴 **High Priority:**\n• Total Cholesterol: ${reportData?.find(d => d?.parameter === 'Total Cholesterol')?.value || 'N/A'} mg/dL (High) - Cardiovascular risk\n• LDL Cholesterol: ${reportData?.find(d => d?.parameter === 'LDL Cholesterol')?.value || 'N/A'} mg/dL (High) - "Bad" cholesterol\n\n🟡 **Monitor Closely:**\n• HDL Cholesterol: ${reportData?.find(d => d?.parameter === 'HDL Cholesterol')?.value || 'N/A'} mg/dL (Low) - "Good" cholesterol needs improvement\n\n✅ **Normal Values:**\n• Hemoglobin: ${reportData?.find(d => d?.parameter === 'Hemoglobin')?.value || 'N/A'} g/dL\n• White Blood Cells: ${reportData?.find(d => d?.parameter === 'White Blood Cells')?.value || 'N/A'} K/uL\n• Platelets: ${reportData?.find(d => d?.parameter === 'Platelets')?.value || 'N/A'} K/uL\n\nSchedule a follow-up appointment with your healthcare provider to discuss the high-priority items.`,
      
      terminology: `Let me explain the key medical terms in your report:\n\n**Hemoglobin (Hgb):** A protein in red blood cells that carries oxygen from your lungs to the rest of your body. Normal levels indicate good oxygen transport.\n\n**Total Cholesterol:** The total amount of cholesterol in your blood, including both "good" (HDL) and "bad" (LDL) cholesterol.\n\n**HDL Cholesterol:** "Good" cholesterol that helps remove other forms of cholesterol from your bloodstream and transport them to your liver for disposal.\n\n**LDL Cholesterol:** "Bad" cholesterol that can build up in artery walls, potentially leading to heart disease and stroke.\n\n**White Blood Cells (WBC):** Cells that fight infection and disease. Normal levels suggest a healthy immune system.\n\n**Platelets:** Cell fragments that help your blood clot properly to prevent excessive bleeding.\n\nThese measurements help your doctor assess your overall health and identify potential issues early.`
    };

    // Determine response based on question content
    const lowerQuestion = question?.toLowerCase();
    let response = "I understand you're asking about your medical report. Let me analyze your results and provide some insights.\n\n";
    
    if (lowerQuestion?.includes('cholesterol')) {
      response = responses?.cholesterol;
    } else if (lowerQuestion?.includes('hemoglobin')) {
      response = responses?.hemoglobin;
    } else if (lowerQuestion?.includes('compare') || lowerQuestion?.includes('previous') || lowerQuestion?.includes('trend')) {
      response = responses?.trends;
    } else if (lowerQuestion?.includes('lifestyle') || lowerQuestion?.includes('changes') || lowerQuestion?.includes('recommend')) {
      response = responses?.lifestyle;
    } else if (lowerQuestion?.includes('attention') || lowerQuestion?.includes('priority') || lowerQuestion?.includes('immediate')) {
      response = responses?.priority;
    } else if (lowerQuestion?.includes('terminology') || lowerQuestion?.includes('explain') || lowerQuestion?.includes('mean')) {
      response = responses?.terminology;
    } else {
      response += `Based on your ${reportData?.length} test parameters, I can see several important values:\n\n`;
      reportData?.forEach(item => {
        response += `• ${item?.parameter}: ${item?.value} ${item?.unit} (${item?.status})\n`;
      });
      response += `\nFeel free to ask specific questions about any of these values, trends, or what they mean for your health.`;
    }

    response += `\n\n⚠️ **Important:** This information is for educational purposes only and should not replace professional medical advice. Always consult with your healthcare provider for medical decisions.`;

    return response;
  };

  const handleSendMessage = async (message) => {
    if (!selectedReport) return;

    const userMessage = {
      id: Date.now(),
      text: message,
      isUser: true,
      timestamp: new Date()?.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      medicalData: null
    };

    setMessages(prev => [...prev, userMessage]);
    setShowSuggestions(false);
    setIsLoading(true);

    try {
      const aiResponse = await getRAGResponse(message, selectedReport?.extractedData);
      
      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        isUser: false,
        timestamp: new Date()?.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        }),
        medicalData: selectedReport?.extractedData?.filter(item => 
          message?.toLowerCase()?.includes(item?.parameter?.toLowerCase()) ||
          aiResponse?.toLowerCase()?.includes(item?.parameter?.toLowerCase())
        )?.slice(0, 4)
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        text: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
        isUser: false,
        timestamp: new Date()?.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        }),
        medicalData: null
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuestionSelect = (question) => {
    handleSendMessage(question);
  };

  const handleReportSelect = (report) => {
    setSelectedReport(report);
    setMessages([]);
    setShowSuggestions(true);
    setSelectedConversationId(null);
  };

  const handleConversationSelect = (conversation) => {
    const report = mockReports?.find(r => r?.id === conversation?.reportId);
    if (report) {
      setSelectedReport(report);
      setSelectedConversationId(conversation?.id);
      setShowSuggestions(false);
      
      // Mock loading previous messages
      const mockMessages = [
        {
          id: 1,
          text: conversation?.title?.includes('Cholesterol') ? "What do my cholesterol levels indicate?" : "Are my thyroid levels normal?",
          isUser: true,
          timestamp: "2:30 PM",
          medicalData: null
        },
        {
          id: 2,
          text: conversation?.lastMessage,
          isUser: false,
          timestamp: "2:31 PM",
          medicalData: report?.extractedData?.slice(0, 3)
        }
      ];
      
      setMessages(mockMessages);
    }
  };

  const handleClearHistory = () => {
    setConversations([]);
    setSelectedConversationId(null);
  };

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    setConversations(mockConversations);
  }, []);

  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        isSidebarCollapsed={sidebarCollapsed}
      />
      <Sidebar 
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <motion.main
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className={`transition-all duration-300 ease-out pt-16 ${
          sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
        }`}
      >
        <div className="max-w-6xl mx-auto p-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Icon name="MessageSquare" size={24} color="white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Chat Assistant</h1>
                <p className="text-muted-foreground">Get AI-powered insights about your medical reports</p>
              </div>
            </div>
          </div>

          {/* Report Context Panel */}
          <ReportContextPanel
            selectedReport={selectedReport}
            onReportSelect={handleReportSelect}
            reports={mockReports}
          />

          {/* Conversation History */}
          <ConversationHistory
            conversations={conversations}
            onConversationSelect={handleConversationSelect}
            selectedConversationId={selectedConversationId}
            onClearHistory={handleClearHistory}
          />

          {/* Suggested Questions */}
          <SuggestedQuestions
            selectedReport={selectedReport}
            onQuestionSelect={handleQuestionSelect}
            isVisible={showSuggestions && messages?.length === 0}
          />

          {/* Chat Messages */}
          {messages?.length > 0 && (
            <div className="bg-card border border-border rounded-lg mb-6">
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Icon name="MessageCircle" size={16} color="white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Conversation</h3>
                    <p className="text-sm text-muted-foreground">
                      Discussing: {selectedReport?.name}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {messages?.map((message) => (
                    <ChatMessage
                      key={message?.id}
                      message={message?.text}
                      isUser={message?.isUser}
                      timestamp={message?.timestamp}
                      medicalData={message?.medicalData}
                    />
                  ))}
                  
                  {isLoading && (
                    <ChatMessage 
                      message=""
                      isUser={false}
                      timestamp=""
                      medicalData={null}
                      isTyping={true} 
                    />
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!selectedReport && messages?.length === 0 && (
            <div className="bg-card border border-border rounded-lg p-12 text-center">
              <Icon name="Bot" size={64} className="mx-auto text-muted-foreground mb-6" />
              <h3 className="text-2xl font-semibold text-foreground mb-4">Welcome to Your AI Medical Assistant</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Select a medical report from the context panel above to start an intelligent conversation about your health data. 
                I can help explain your results, identify trends, and provide educational insights.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <div className="bg-muted rounded-lg p-4">
                  <Icon name="FileText" size={32} className="mx-auto text-primary mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Report Analysis</h4>
                  <p className="text-sm text-muted-foreground">Get detailed explanations of your medical test results</p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <Icon name="TrendingUp" size={32} className="mx-auto text-accent mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Trend Tracking</h4>
                  <p className="text-sm text-muted-foreground">Compare results across multiple reports over time</p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <Icon name="Lightbulb" size={32} className="mx-auto text-warning mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Health Insights</h4>
                  <p className="text-sm text-muted-foreground">Receive personalized recommendations and explanations</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chat Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          disabled={!selectedReport}
        />
      </motion.main>
    </div>
  );
};

export default ChatAssistant;