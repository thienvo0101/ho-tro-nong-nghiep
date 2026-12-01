import type { DiagnosisResult, Language } from '../types';

export interface SampleCase {
  id: string;
  imageUrl: string;
  cropHint: Record<Language, string>;
  title: Record<Language, string>;
  result: Record<Language, DiagnosisResult>;
}

export const SAMPLE_DIAGNOSES: SampleCase[] = [
  {
    id: 'rice-blast',
    imageUrl: '/src/assets/images/sample_rice_blast_1796101548620.jpg',
    cropHint: { vi: 'Lúa nước', en: 'Paddy Rice' },
    title: {
      vi: 'Lúa — Bệnh đạo ôn lá',
      en: 'Rice — Leaf Blast',
    },
    result: {
      vi: {
        plantName: 'Cây Lúa nước',
        scientificName: 'Oryza sativa',
        healthStatus: 'critical',
        diseaseName: 'Bệnh đạo ôn lá (Pyricularia oryzae)',
        confidenceLevel: 'Cao (94%)',
        summary:
          'Trên phiến lá xuất hiện nhiều vết bệnh hình thoi đặc trưng, viền nâu sẫm và tâm xám tro. Các vết có xu hướng liên kết gây cháy khô chóp lá nếu không xử lý sớm.',
        rootCauses: [
          'Nấm Pyricularia oryzae phát tán mạnh qua gió khi ẩm độ không khí > 85% và có sương đêm kéo dài.',
          'Bón thừa phân đạm (Urea) khiến lá lúa xanh mướt, mô biểu bì mỏng và giảm sức đề kháng.',
          'Mật độ sạ dày làm tầng lá dưới thiếu ánh sáng và kém thông thoáng.',
        ],
        organicTreatments: [
          'Ngưng bón phân đạm và phân bón lá chứa hàm lượng N cao ngay lập tức.',
          'Giữ mực nước ruộng ổn định 3–5 cm, tránh để ruộng bị khô hạn đột ngột làm cây suy yếu.',
          'Phun chế phẩm sinh học chứa Bacillus subtilis hoặc Chitosan để ức chế bào tử nấm lan rộng.',
        ],
        chemicalTreatments: [
          'Sử dụng thuốc đặc trị chứa hoạt chất Tricyclazole (75% WP) hoặc Isoprothiolane theo liều khuyến cáo trên bao bì.',
          'Phun vào sáng sớm khi tan sương hoặc chiều mát; phun ướt đều hai mặt lá và lặp lại sau 5–7 ngày nếu bệnh nặng.',
        ],
        preventionTips: [
          'Áp dụng bảng so màu lá lúa (LCC) để cân đối lượng phân đạm theo từng giai đoạn.',
          'Bổ sung Silic và Kali giúp thành tế bào lá cứng cáp, hạn chế nấm xâm nhập.',
          'Sạ thưa hợp lý (80–100 kg giống/ha) để ruộng luôn thông thoáng.',
        ],
        isSample: true,
      },
      en: {
        plantName: 'Paddy Rice',
        scientificName: 'Oryza sativa',
        healthStatus: 'critical',
        diseaseName: 'Rice Leaf Blast (Magnaporthe oryzae)',
        confidenceLevel: 'High (94%)',
        summary:
          'Leaves display distinct diamond-shaped lesions with dark brown borders and ash-gray centers. Severe lesions may coalesce and scorch entire leaf blades if left untreated.',
        rootCauses: [
          'Airborne fungal spores thrive when relative humidity exceeds 85% with prolonged morning dew.',
          'Excessive nitrogen (Urea) application produces lush, thin-walled foliage vulnerable to penetration.',
          'Dense seeding rates restrict canopy airflow and trap moisture near lower leaves.',
        ],
        organicTreatments: [
          'Halt all nitrogen top-dressing and high-N foliar sprays immediately.',
          'Maintain a steady 3–5 cm water layer in the paddy to minimize drought stress.',
          'Apply bio-fungicides containing Bacillus subtilis or Chitosan to suppress spore germination.',
        ],
        chemicalTreatments: [
          'Apply targeted systemic fungicides containing Tricyclazole (75% WP) or Azoxystrobin per label directions.',
          'Spray during early morning after dew dries or late afternoon; repeat after 5–7 days if lesions remain active.',
        ],
        preventionTips: [
          'Use a Leaf Color Chart (LCC) to calibrate nitrogen splits accurately.',
          'Supplement with Potassium and Silicon to reinforce leaf epidermal cell walls.',
          'Maintain balanced seeding density (80–100 kg/ha) for better canopy ventilation.',
        ],
        isSample: true,
      },
    },
  },
  {
    id: 'tomato-blight',
    imageUrl: '/src/assets/images/sample_tomato_blight_1796101549533.jpg',
    cropHint: { vi: 'Cà chua', en: 'Tomato' },
    title: {
      vi: 'Cà chua — Bệnh đốm vòng',
      en: 'Tomato — Early Blight',
    },
    result: {
      vi: {
        plantName: 'Cây Cà chua',
        scientificName: 'Solanum lycopersicum',
        healthStatus: 'mild',
        diseaseName: 'Bệnh đốm vòng lá (Alternaria solani)',
        confidenceLevel: 'Cao (91%)',
        summary:
          'Lá xuất hiện đốm tròn nâu đen có các vòng đồng tâm giống bia bắn, xung quanh có quầng vàng nhẹ. Bệnh thường khởi phát từ các lá già tầng gốc rồi lan dần lên trên.',
        rootCauses: [
          'Nấm Alternaria solani tồn lưu trong đất và tàn dư cây trồng, bắn lên lá khi tưới nước mạnh.',
          'Tưới phun mưa vào chiều tối khiến bề mặt lá ẩm ướt suốt đêm.',
          'Cây thiếu hụt Kali hoặc Canxi trong giai đoạn mang hoa và nuôi trái.',
        ],
        organicTreatments: [
          'Cắt tỉa sạch các lá già bị bệnh ở tầng gốc, thu gom tiêu hủy ngoài khu vực vườn.',
          'Chuyển sang tưới nhỏ giọt trực tiếp vào gốc vào buổi sáng, tránh làm ướt lá.',
          'Phun chế phẩm Trichoderma hoặc dung dịch Nano Đồng sinh học pha loãng quanh tán.',
        ],
        chemicalTreatments: [
          'Phun luân phiên hoạt chất Mancozeb hoặc Azoxystrobin + Difenoconazole theo đúng liều lượng nhà sản xuất.',
          'Tuân thủ nghiêm thời gian cách ly tối thiểu 7–10 ngày trước khi thu hoạch trái.',
        ],
        preventionTips: [
          'Phủ rơm hoặc màng phủ nông nghiệp để ngăn bào tử nấm từ đất bắn lên lá.',
          'Luân canh cà chua với cây họ đậu hoặc ngô sau 2–3 vụ liên tiếp.',
          'Bón cân đối NPK 15-15-30 kết hợp Canxi-Bo trong giai đoạn nuôi trái.',
        ],
        isSample: true,
      },
      en: {
        plantName: 'Tomato',
        scientificName: 'Solanum lycopersicum',
        healthStatus: 'mild',
        diseaseName: 'Early Blight (Alternaria solani)',
        confidenceLevel: 'High (91%)',
        summary:
          'Dark brown lesions show characteristic concentric target rings surrounded by a yellow chlorotic halo. Symptoms typically begin on lower older foliage before advancing upward.',
        rootCauses: [
          'Overwintering spores in soil splash onto lower leaves during overhead watering or rain.',
          'Evening foliar wetting keeps leaf surfaces damp overnight.',
          'Potassium or Calcium stress during flowering weakens older leaf tissue.',
        ],
        organicTreatments: [
          'Prune and dispose of affected lower leaves away from the growing bed.',
          'Switch to morning drip irrigation at the root zone to keep foliage dry.',
          'Spray biological Trichoderma or OMRI-listed copper octanoate evenly across the canopy.',
        ],
        chemicalTreatments: [
          'Rotate protectant fungicides such as Mancozeb or Chlorothalonil, or systemic Azoxystrobin per label guidance.',
          'Observe a strict 7–10 day pre-harvest interval before picking ripening fruit.',
        ],
        preventionTips: [
          'Apply straw or plastic mulch to block soil-borne spore splash.',
          'Rotate tomatoes out of Solanaceae beds every 2–3 seasons.',
          'Maintain balanced Potassium and Calcium nutrition throughout fruit set.',
        ],
        isSample: true,
      },
    },
  },
  {
    id: 'durian-healthy',
    imageUrl: '/src/assets/images/sample_durian_leaf_1796101549512.jpg',
    cropHint: { vi: 'Sầu riêng', en: 'Durian' },
    title: {
      vi: 'Sầu riêng — Lá khỏe mạnh',
      en: 'Durian — Healthy Foliage',
    },
    result: {
      vi: {
        plantName: 'Cây Sầu riêng',
        scientificName: 'Durio zibethinus',
        healthStatus: 'healthy',
        diseaseName: 'Không phát hiện bệnh hại',
        confidenceLevel: 'Cao (96%)',
        summary:
          'Phiến lá xanh đậm bóng khỏe, gân lá nổi rõ đều đặn và không có dấu hiệu cháy chóp, đốm nấm hay chích hút của rầy xanh, nhện đỏ.',
        rootCauses: [
          'Cây đang hấp thu dinh dưỡng cân đối và hệ rễ hoạt động ổn định.',
          'Độ thông thoáng tán và chế độ tưới tiêu hiện tại phù hợp với điều kiện sinh trưởng.',
        ],
        organicTreatments: [
          'Duy trì bón phân hữu cơ hoai mục kết hợp Trichoderma định kỳ mỗi 3 tháng quanh tán.',
          'Có thể bổ sung axit humic và rong biển nhẹ trước mỗi đợt ra cơi đọt mới.',
        ],
        chemicalTreatments: [
          'Không cần phun thuốc bảo vệ thực vật hóa học ở thời điểm hiện tại.',
          'Chỉ sử dụng chế phẩm phòng ngừa nhẹ nếu dự báo có đợt rầy nhảy bùng phát khi đọt non vừa nhú.',
        ],
        preventionTips: [
          'Kiểm tra định kỳ mặt dưới lá non vào sáng sớm để phát hiện sớm nhện đỏ mùa nắng.',
          'Giữ rãnh thoát nước quanh gốc thông thoáng trước các đợt mưa kéo dài.',
          'Tiếp tục theo dõi lịch tưới và tỷ lệ NPK theo giai đoạn trong mục Theo dõi cây trồng.',
        ],
        isSample: true,
      },
      en: {
        plantName: 'Durian',
        scientificName: 'Durio zibethinus',
        healthStatus: 'healthy',
        diseaseName: 'No disease detected',
        confidenceLevel: 'High (96%)',
        summary:
          'Leaves show rich glossy chlorophyll color, crisp venation, and intact margins with no visible fungal lesions, tip burn, or psyllid/mite feeding damage.',
        rootCauses: [
          'Balanced nutrient uptake and active root-zone aeration.',
          'Current canopy ventilation and irrigation cadence align well with vegetative vigor.',
        ],
        organicTreatments: [
          'Continue applying aged compost enriched with Trichoderma every 3 months along the drip line.',
          'Drench light humic acid + seaweed extract just before the next leaf flush emerges.',
        ],
        chemicalTreatments: [
          'No chemical fungicides or insecticides are required at this time.',
          'Reserve targeted treatments strictly for active pest thresholds during tender flush stages.',
        ],
        preventionTips: [
          'Inspect undersides of young leaves weekly during dry spells for spider mites.',
          'Keep orchard perimeter drainage clear ahead of heavy seasonal rain.',
          'Follow stage-specific irrigation and NPK targets in the Crop Care Tracker.',
        ],
        isSample: true,
      },
    },
  },
];
