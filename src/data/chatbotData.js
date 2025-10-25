// Dữ liệu hardcode cho dashboard chatbot y tế
export const chatbotData = {
  // Dữ liệu cho biểu đồ số lượt hỏi theo thời gian
  queriesOverTime: {
    monthly: {
      labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
      data1: [120, 150, 180, 200, 220, 250, 280, 300, 320, 350, 380, 400], // Tổng lượt hỏi
      data2: [100, 130, 160, 180, 200, 230, 260, 280, 300, 330, 360, 380]  // Lượt hỏi thành công
    },
    weekly: {
      labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      data1: [45, 52, 48, 60, 55, 38, 42], // Tổng lượt hỏi tuần
      data2: [40, 48, 44, 55, 50, 35, 38]  // Lượt hỏi thành công tuần
    }
  },

    all_stars_count: [10, 20, 50, 100, 150], // Giá trị tương ứng với 1-5 sao
  // Dữ liệu tổng quan
  overview: {
    totalQueries: 4500,
    successRate: 85.5,
    avgRating: 4.2,
    totalUsers: 1200,
    responseTime: 2.3
  },

  // Dữ liệu phân bố đánh giá
  ratingDistribution: {
    1: 50,
    2: 100, 
    3: 200,
    4: 300,
    5: 350
  },

  // Dữ liệu chủ đề phổ biến
  popularTopics: {
    'COVID-19': 200,
    'Tim mạch': 150,
    'Nhi khoa': 100,
    'Thuốc': 80,
    'Khám bệnh': 70,
    'Dinh dưỡng': 60
  },

  // Dữ liệu hiệu suất RAG
  ragPerformance: {
    accuracy: 75,
    precision: 78,
    recall: 72,
    f1Score: 75
  },

  // Dữ liệu thời gian phản hồi
  responseTimeData: {
    '< 1s': 15,
    '1-2s': 35,
    '2-3s': 30,
    '> 3s': 20
  },

  // Dữ liệu người dùng
  userData: {
    newUsers: 400,
    returningUsers: 600,
    activeUsers: 800
  },

  // Dữ liệu theo chuyên khoa
  specialtyPerformance: {
    'Nhi khoa': 4.2,
    'Tim mạch': 3.8,
    'COVID-19': 4.0,
    'Thuốc': 3.9,
    'Dinh dưỡng': 4.1
  }
};

export default chatbotData;
