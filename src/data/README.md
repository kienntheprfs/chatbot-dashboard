# Hướng dẫn sử dụng Data cho Dashboard

## Cách truyền data hardcode vào IncomeAreaChart

### 1. Sử dụng data mặc định từ chatbotData.js

```jsx
import { chatbotData } from 'data/chatbotData';
import IncomeAreaChart from './IncomeAreaChart';

// Sử dụng data mặc định
<IncomeAreaChart view="monthly" data={chatbotData.queriesOverTime} />
```

### 2. Sử dụng data tùy chỉnh

```jsx
const customData = {
  monthly: {
    labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
    data1: [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160], // Tổng lượt hỏi
    data2: [40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150]  // Lượt hỏi thành công
  },
  weekly: {
    labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    data1: [20, 25, 30, 35, 40, 45, 50], // Tổng lượt hỏi
    data2: [15, 20, 25, 30, 35, 40, 45]  // Lượt hỏi thành công
  }
};

<IncomeAreaChart view="monthly" data={customData} />
```

### 3. Cấu trúc data

Data phải có cấu trúc như sau:

```javascript
{
  monthly: {
    labels: string[],    // Nhãn cho trục X (tháng)
    data1: number[],     // Dữ liệu cho đường 1
    data2: number[]      // Dữ liệu cho đường 2
  },
  weekly: {
    labels: string[],    // Nhãn cho trục X (tuần)
    data1: number[],     // Dữ liệu cho đường 1
    data2: number[]      // Dữ liệu cho đường 2
  }
}
```

### 4. Props của IncomeAreaChart

- `view`: 'monthly' | 'weekly' - Chế độ hiển thị
- `data`: object - Dữ liệu cho biểu đồ (optional, sẽ dùng data mặc định nếu không truyền)

### 5. Ví dụ hoàn chỉnh

Xem file `CustomDataExample.jsx` để có ví dụ chi tiết về cách sử dụng.