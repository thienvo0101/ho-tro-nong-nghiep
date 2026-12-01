import type { Language } from '../types';

export interface TranslationBundle {
  nav: {
    home: string;
    diagnosis: string;
    tracker: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    switchLang: string;
    switchThemeLight: string;
    switchThemeDark: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaScan: string;
    ctaTrack: string;
    heroImageCaption: string;
    metricsStrip: {
      value: string;
      label: string;
    }[];
    capabilitiesTitle: string;
    capabilitiesSubtitle: string;
    capabilities: {
      index: string;
      title: string;
      description: string;
      actionLabel: string;
      targetPage: 'diagnosis' | 'tracker' | 'contact';
    }[];
    orchardTitle: string;
    orchardBody: string;
    orchardImageAlt: string;
    tipsTitle: string;
    tipsSubtitle: string;
    tipFilters: {
      id: 'all' | 'rainy' | 'dry' | 'soil';
      label: string;
    }[];
    tips: {
      id: string;
      season: 'rainy' | 'dry' | 'soil';
      seasonLabel: string;
      cropTag: string;
      title: string;
      detail: string;
      actionWindow: string;
    }[];
  };
  diagnosis: {
    pageTitle: string;
    pageSubtitle: string;
    uploadBtn: string;
    cameraBtn: string;
    clearBtn: string;
    dropHint: string;
    supportedFormats: string;
    plantHintLabel: string;
    plantHintPlaceholder: string;
    analyzeBtn: string;
    analyzingBtn: string;
    sampleSectionTitle: string;
    sampleSectionSubtitle: string;
    useSampleBtn: string;
    previewBadge: string;
    emptyTitle: string;
    emptyBody: string;
    statusLabels: {
      healthy: string;
      mild: string;
      critical: string;
    };
    cards: {
      plantLabel: string;
      diseaseLabel: string;
      confidenceLabel: string;
      rootCauses: string;
      organicRemedies: string;
      chemicalRemedies: string;
      prevention: string;
      goToTracker: string;
    };
    errorPrefix: string;
  };
  tracker: {
    pageTitle: string;
    pageSubtitle: string;
    selectCropLabel: string;
    selectStageLabel: string;
    stageNames: {
      seedling: string;
      vegetative: string;
      flowering: string;
      fruiting: string;
    };
    cropMeta: {
      temp: string;
      soilPh: string;
      stageWindow: string;
    };
    wateringTitle: string;
    wateringFrequency: string;
    wateringVolume: string;
    wateringTime: string;
    wateringMethod: string;
    fertilizingTitle: string;
    npkLabel: string;
    organicLabel: string;
    mineralLabel: string;
    intervalLabel: string;
    checklistTitle: string;
    checklistSubtitle: string;
    resetChecklist: string;
    addTaskPlaceholder: string;
    addTaskBtn: string;
    notesTitle: string;
    notesPlaceholder: string;
    notesSaved: string;
    progressLabel: string;
  };
  contact: {
    pageTitle: string;
    pageSubtitle: string;
    faqTitle: string;
    faqSearchPlaceholder: string;
    faqEmpty: string;
    faqs: {
      id: string;
      category: string;
      question: string;
      answer: string;
    }[];
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    topicLabel: string;
    topics: {
      value: string;
      label: string;
    }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successBody: string;
    validation: {
      nameError: string;
      contactError: string;
      messageError: string;
    };
    channelsTitle: string;
    channels: {
      label: string;
      value: string;
      note: string;
    }[];
  };
  footer: {
    mission: string;
    quickLinksTitle: string;
    supportTitle: string;
    hotline: string;
    email: string;
    hours: string;
    office: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  vi: {
    nav: {
      home: 'Trang chủ',
      diagnosis: 'Chẩn đoán bệnh',
      tracker: 'Theo dõi cây trồng',
      contact: 'Liên hệ',
      openMenu: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu',
      switchLang: 'Chuyển ngôn ngữ',
      switchThemeLight: 'Chuyển sang giao diện sáng',
      switchThemeDark: 'Chuyển sang giao diện tối',
    },
    home: {
      heroEyebrow: 'Nông nghiệp chính xác · Hỗ trợ song ngữ Việt - Anh',
      heroTitle: 'Chẩn đoán bệnh cây trồng tức thì và quản lý lịch chăm sóc theo mùa vụ',
      heroSubtitle:
        'Chụp ảnh lá cây để nhận diện sớm nấm bệnh, thiếu hụt dinh dưỡng và tra cứu chu kỳ tưới tiêu, bón phân NPK phù hợp từng giai đoạn sinh trưởng.',
      ctaScan: 'Quét bệnh cây trồng',
      ctaTrack: 'Theo dõi lịch chăm sóc',
      heroImageCaption: 'Ruộng bậc thang và nhà màng canh tác sạch ứng dụng theo dõi sinh trưởng định kỳ.',
      metricsStrip: [
        { value: '6', label: 'Nhóm cây trồng chủ lực Việt Nam' },
        { value: '24', label: 'Phác đồ tưới & NPK theo 4 giai đoạn' },
        { value: '< 10s', label: 'Thời gian phân tích ảnh lá bằng AI' },
        { value: '24/7', label: 'Lưu nhật ký chăm sóc ngoại tuyến' },
      ],
      capabilitiesTitle: 'Công cụ thực địa cho nhà vườn và nông hộ',
      capabilitiesSubtitle:
        'Thiết kế gọn nhẹ để thao tác nhanh ngoài đồng ruộng trên cả điện thoại và máy tính.',
      capabilities: [
        {
          index: '01.',
          title: 'Chẩn đoán bệnh qua ảnh lá bằng AI',
          description:
            'Tải ảnh hoặc chụp trực tiếp bằng camera. Hệ thống phân tích triệu chứng trên phiến lá, xác định tác nhân gây hại và đề xuất biện pháp xử lý sinh học lẫn hóa học an toàn.',
          actionLabel: 'Mở máy quét bệnh',
          targetPage: 'diagnosis',
        },
        {
          index: '02.',
          title: 'Chu kỳ tưới nước và bón phân NPK thông minh',
          description:
            'Tra cứu lượng nước tưới theo m² hoặc gốc, thời điểm tưới tối ưu và tỷ lệ NPK cho Lúa, Sầu riêng, Cà phê, Cà chua, Rau ăn lá và Thanh long qua từng giai đoạn.',
          actionLabel: 'Xem lịch chăm sóc',
          targetPage: 'tracker',
        },
        {
          index: '03.',
          title: 'Trung tâm giải đáp và kết nối khuyến nông',
          description:
            'Tra cứu nhanh câu hỏi thường gặp về pha phân bón, cách chụp ảnh chẩn đoán chuẩn nét và gửi yêu cầu tư vấn trực tiếp tới đội ngũ kỹ sư nông học.',
          actionLabel: 'Liên hệ hỗ trợ',
          targetPage: 'contact',
        },
      ],
      orchardTitle: 'Quản lý độ ẩm và dinh dưỡng đồng đều theo từng luống trồng',
      orchardBody:
        'Kết hợp tưới nhỏ giọt vào sáng sớm với bảng kiểm công việc hằng ngày giúp giảm thất thoát phân đạm, hạn chế nấm Phytophthora vùng rễ và tiết kiệm đến 30% lượng nước tưới mùa khô.',
      orchardImageAlt: 'Hệ thống tưới nhỏ giọt trên luống rau xanh và cây ăn trái non vào buổi sáng',
      tipsTitle: 'Khuyến nghị canh tác theo mùa vụ',
      tipsSubtitle: 'Chọn nhóm điều kiện thời tiết để xem nhanh lưu ý phòng bệnh và chăm sóc đất.',
      tipFilters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'rainy', label: 'Mùa mưa ẩm' },
        { id: 'dry', label: 'Mùa khô nắng' },
        { id: 'soil', label: 'Cải tạo đất & rễ' },
      ],
      tips: [
        {
          id: 'tip-1',
          season: 'rainy',
          seasonLabel: 'Mùa mưa ẩm',
          cropTag: 'Sầu riêng · Tiêu · Thanh long',
          title: 'Xẻ rãnh thoát nước trước khi mưa lớn kéo dài',
          detail:
            'Độ ẩm đất bão hòa trên 48 giờ tạo điều kiện cho nấm Phytophthora gây thối rễ, xì mủ thân. Giữ mặt mô cao hơn rãnh thoát tối thiểu 25–30 cm và tỉa cành sát gốc để thông thoáng.',
          actionWindow: 'Kiểm tra mỗi tuần',
        },
        {
          id: 'tip-2',
          season: 'rainy',
          seasonLabel: 'Mùa mưa ẩm',
          cropTag: 'Lúa · Cà chua',
          title: 'Giảm đạm vào giai đoạn đẻ nhánh rộ khi trời âm u',
          detail:
            'Bón thừa đạm khi ẩm độ không khí cao trên 85% khiến lá mềm mỏng, dễ bùng phát bệnh đạo ôn lá và đốm vòng. Bổ sung Kali và Silic giúp cứng cây, tăng đề kháng tự nhiên.',
          actionWindow: 'Trước đợt bón thúc',
        },
        {
          id: 'tip-3',
          season: 'dry',
          seasonLabel: 'Mùa khô nắng',
          cropTag: 'Cà phê · Rau ăn lá',
          title: 'Tưới vào khung giờ 06:00–08:30 sáng và phủ gốc rơm rạ',
          detail:
            'Tránh tưới phun mưa vào giữa trưa nắng gắt gây sốc nhiệt rễ và cháy mép lá. Lớp phủ hữu cơ dày 5–7 cm giúp giữ ẩm tầng mặt và giảm bốc hơi nước tới 35%.',
          actionWindow: 'Hằng ngày mùa khô',
        },
        {
          id: 'tip-4',
          season: 'soil',
          seasonLabel: 'Cải tạo đất & rễ',
          cropTag: 'Đa cây trồng',
          title: 'Đo pH đất trước khi bón phân khoáng định kỳ',
          detail:
            'Đất chua dưới pH 5.0 làm cây khó hấp thu Lân và Canxi. Bón vôi nông nghiệp (CaCO3) kết hợp phân chuồng ủ hoai mục Trichoderma 15 ngày trước khi vào phân NPK.',
          actionWindow: 'Đầu vụ & sau thu hoạch',
        },
      ],
    },
    diagnosis: {
      pageTitle: 'Chẩn đoán bệnh cây trồng bằng AI',
      pageSubtitle:
        'Chụp rõ phần lá hoặc thân có dấu hiệu bất thường dưới ánh sáng tự nhiên để mô hình phân tích nguyên nhân và hướng dẫn xử lý.',
      uploadBtn: 'Tải ảnh lên',
      cameraBtn: 'Chụp ảnh trực tiếp',
      clearBtn: 'Xóa ảnh',
      dropHint: 'Kéo thả ảnh lá cây vào đây hoặc chọn từ thiết bị',
      supportedFormats: 'Hỗ trợ JPG, PNG, WEBP · Nên chụp cận cảnh vùng lá bệnh',
      plantHintLabel: 'Tên cây trồng (tùy chọn)',
      plantHintPlaceholder: 'Ví dụ: Lúa OM5451, Sầu riêng Ri6, Cà chua...',
      analyzeBtn: 'Phân tích cây trồng',
      analyzingBtn: 'Đang phân tích mẫu lá...',
      sampleSectionTitle: 'Xem trước nhanh với ảnh mẫu thực địa',
      sampleSectionSubtitle:
        'Chọn một mẫu dưới đây để xem trước giao diện báo cáo chẩn đoán hoặc chạy phân tích AI trực tiếp.',
      useSampleBtn: 'Xem mẫu báo cáo',
      previewBadge: 'Báo cáo mẫu minh họa',
      emptyTitle: 'Sẵn sàng tiếp nhận mẫu ảnh thực vật',
      emptyBody:
        'Tải ảnh lá cây lên và nhấn "Phân tích cây trồng" để nhận chẩn đoán bệnh lý, nguyên nhân gốc rễ và quy trình xử lý chi tiết.',
      statusLabels: {
        healthy: 'Cây khỏe mạnh',
        mild: 'Bệnh nhẹ / Cần theo dõi',
        critical: 'Cảnh báo nghiêm trọng',
      },
      cards: {
        plantLabel: 'Nhận diện thực vật',
        diseaseLabel: 'Bệnh lý / Tác nhân phát hiện',
        confidenceLabel: 'Độ tin cậy đánh giá',
        rootCauses: 'Nguyên nhân gốc rễ',
        organicRemedies: 'Biện pháp sinh học & hữu cơ',
        chemicalRemedies: 'Hoạt chất đặc trị & lưu ý liều lượng',
        prevention: 'Phòng ngừa tái phát',
        goToTracker: 'Mở lịch chăm sóc cây trồng',
      },
      errorPrefix: 'Không thể hoàn tất phân tích:',
    },
    tracker: {
      pageTitle: 'Theo dõi lịch chăm sóc cây trồng',
      pageSubtitle:
        'Chọn loại cây và giai đoạn phát triển để xem chu kỳ tưới tiêu, tỷ lệ NPK khuyến nghị và lưu nhật ký công việc.',
      selectCropLabel: '1. Chọn loại cây trồng',
      selectStageLabel: '2. Chọn giai đoạn sinh trưởng',
      stageNames: {
        seedling: 'Cây con / Bén rễ',
        vegetative: 'Sinh trưởng thân lá',
        flowering: 'Ra hoa / Làm đòng',
        fruiting: 'Nuôi trái / Chắc hạt',
      },
      cropMeta: {
        temp: 'Nhiệt độ thích hợp',
        soilPh: 'pH đất tối ưu',
        stageWindow: 'Thời gian giai đoạn',
      },
      wateringTitle: 'Chu kỳ tưới nước',
      wateringFrequency: 'Tần suất tưới',
      wateringVolume: 'Định mức nước',
      wateringTime: 'Khung giờ tối ưu',
      wateringMethod: 'Kỹ thuật áp dụng',
      fertilizingTitle: 'Kế hoạch bón phân',
      npkLabel: 'Công thức NPK ưu tiên',
      organicLabel: 'Phân hữu cơ & vi sinh',
      mineralLabel: 'Phân khoáng / Vi lượng',
      intervalLabel: 'Chu kỳ lặp lại',
      checklistTitle: 'Danh sách công việc chăm sóc',
      checklistSubtitle: 'Đánh dấu các đầu việc đã hoàn thành (tự động lưu trên trình duyệt).',
      resetChecklist: 'Đặt lại danh sách',
      addTaskPlaceholder: 'Thêm việc cần làm riêng (vd: Phun Trichoderma hàng 3)...',
      addTaskBtn: 'Thêm việc',
      notesTitle: 'Ghi chú thực địa của nông hộ',
      notesPlaceholder: 'Ghi lại tình trạng thời tiết, lượng phân đã bón hoặc dấu hiệu sâu bệnh mới...',
      notesSaved: 'Đã lưu tự động',
      progressLabel: 'Tiến độ giai đoạn',
    },
    contact: {
      pageTitle: 'Liên hệ & Trung tâm hỗ trợ nhà nông',
      pageSubtitle:
        'Tra cứu giải đáp kỹ thuật canh tác hoặc gửi câu hỏi trực tiếp cho bộ phận khuyến nông.',
      faqTitle: 'Câu hỏi thường gặp (FAQ)',
      faqSearchPlaceholder: 'Tìm kiếm câu hỏi (vd: chụp ảnh, NPK, đạo ôn, pH đất)...',
      faqEmpty: 'Không tìm thấy câu hỏi phù hợp từ khóa. Bạn có thể gửi câu hỏi ở biểu mẫu bên cạnh.',
      faqs: [
        {
          id: 'faq-1',
          category: 'Chẩn đoán AI',
          question: 'Chụp ảnh lá cây như thế nào để AI nhận diện bệnh chính xác nhất?',
          answer:
            'Nên chụp vào buổi sáng hoặc nơi có ánh sáng tản đều, tránh bóng râm gắt. Đặt mặt lá có vết bệnh chiếm khoảng 60–70% khung hình, giữ máy chắc tay để thấy rõ viền vết bệnh và màu sắc tự nhiên của lá.',
        },
        {
          id: 'faq-2',
          category: 'Chẩn đoán AI',
          question: 'Ứng dụng có phân biệt được thiếu dinh dưỡng với nấm bệnh không?',
          answer:
            'Có. Hệ thống đối chiếu hình thái vết bệnh: thiếu dinh dưỡng thường gây vàng đồng đều hoặc vàng gân lá đối xứng trên nhiều lá già/non, trong khi nấm bệnh thường tạo đốm vòng đồng tâm, vết hình thoi hoặc lớp bào tử khu trú.',
        },
        {
          id: 'faq-3',
          category: 'Phân bón & Tưới',
          question: 'Có thể pha chung phân bón lá với thuốc trừ nấm sinh học không?',
          answer:
            'Không nên pha chung thuốc gốc đồng hoặc hóa chất sát khuẩn mạnh với chế phẩm vi sinh (Trichoderma, Bacillus) vì sẽ tiêu diệt vi sinh vật có lợi. Nên phun cách nhau tối thiểu 5–7 ngày.',
        },
        {
          id: 'faq-4',
          category: 'Dữ liệu & Sử dụng',
          question: 'Lịch chăm sóc và ghi chú có bị mất khi tắt trình duyệt không?',
          answer:
            'Toàn bộ trạng thái đánh dấu công việc và ghi chú thực địa trong trang Theo dõi cây trồng được lưu trực tiếp trong bộ nhớ trình duyệt (localStorage), giúp bạn mở lại nhanh ngoài đồng mà không cần đăng nhập.',
        },
      ],
      formTitle: 'Gửi yêu cầu tư vấn kỹ thuật',
      formSubtitle: 'Kỹ sư khuyến nông sẽ phản hồi qua điện thoại hoặc email trong vòng 24 giờ làm việc.',
      nameLabel: 'Họ và tên',
      namePlaceholder: 'Nguyễn Văn An',
      contactLabel: 'Số điện thoại hoặc Email',
      contactPlaceholder: '0912 345 678 hoặc email@nongho.vn',
      topicLabel: 'Chủ đề cần hỗ trợ',
      topics: [
        { value: 'disease', label: 'Tư vấn sâu bệnh & thuốc bảo vệ thực vật' },
        { value: 'fertilizer', label: 'Phối trộn phân bón & cải tạo đất' },
        { value: 'irrigation', label: 'Thiết kế lịch tưới tiết kiệm nước' },
        { value: 'app', label: 'Góp ý & hỗ trợ sử dụng ứng dụng' },
      ],
      messageLabel: 'Nội dung chi tiết',
      messagePlaceholder: 'Mô tả giống cây, diện tích canh tác và tình trạng hiện tại...',
      submitBtn: 'Gửi yêu cầu hỗ trợ',
      submittingBtn: 'Đang gửi...',
      successTitle: 'Đã tiếp nhận yêu cầu hỗ trợ',
      successBody: 'Mã phiếu tiếp nhận của bạn là',
      validation: {
        nameError: 'Vui lòng nhập họ tên đầy đủ (tối thiểu 2 ký tự).',
        contactError: 'Vui lòng nhập số điện thoại hoặc địa chỉ email hợp lệ.',
        messageError: 'Vui lòng mô tả chi tiết vấn đề (tối thiểu 8 ký tự).',
      },
      channelsTitle: 'Kênh hỗ trợ trực tiếp',
      channels: [
        {
          label: 'Đường dây nóng khuyến nông',
          value: '1800 6889 (Miễn phí cước)',
          note: 'Tiếp nhận khẩn cấp các đợt bùng phát sâu bệnh diện rộng',
        },
        {
          label: 'Email tư vấn kỹ thuật',
          value: 'hotro@agricare-ai.vn',
          note: 'Gửi kèm hồ sơ đất, kết quả xét nghiệm nước tưới',
        },
        {
          label: 'Giờ làm việc',
          value: '07:00 – 18:00 (Thứ 2 – Thứ 7)',
          note: 'Trực hỗ trợ mùa vụ cao điểm cả Chủ nhật',
        },
        {
          label: 'Trạm khuyến nông liên kết',
          value: 'Số 45 Đường 3/2, P. Xuân Khánh, Q. Ninh Kiều, TP. Cần Thơ',
          note: 'Tiếp nhận mẫu đất và mẫu lá trực tiếp',
        },
      ],
    },
    footer: {
      mission:
        'Nền tảng nông nghiệp thông minh hỗ trợ nông hộ Việt Nam chẩn đoán sớm bệnh hại cây trồng bằng thị giác máy tính và chuẩn hóa quy trình tưới tiêu, bón phân bền vững.',
      quickLinksTitle: 'Điều hướng nhanh',
      supportTitle: 'Thông tin khuyến nông',
      hotline: 'Hotline: 1800 6889',
      email: 'Email: hotro@agricare-ai.vn',
      hours: 'Giờ trực: 07:00 – 18:00 (T2 – T7)',
      office: 'Văn phòng: Ninh Kiều, TP. Cần Thơ',
      copyright: '© 2026 AgriCare AI. Phát triển cho nông nghiệp bền vững.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      diagnosis: 'Disease Diagnosis',
      tracker: 'Crop Tracker',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close menu',
      switchLang: 'Switch language',
      switchThemeLight: 'Switch to light theme',
      switchThemeDark: 'Switch to dark theme',
    },
    home: {
      heroEyebrow: 'Precision Agriculture · Bilingual VI / EN Assistant',
      heroTitle: 'Instant AI plant disease diagnosis and stage-based crop care schedules',
      heroSubtitle:
        'Snap or upload a leaf photo to detect fungal infections, pests, and nutrient deficiencies early, then follow tailored watering and NPK schedules across every growth stage.',
      ctaScan: 'Scan Plant Disease',
      ctaTrack: 'Track Crop Schedule',
      heroImageCaption: 'Terraced rice paddies and clean greenhouses managed with structured stage tracking.',
      metricsStrip: [
        { value: '6', label: 'Core tropical & staple crop profiles' },
        { value: '24', label: 'Stage-specific watering & NPK schedules' },
        { value: '< 10s', label: 'Multimodal leaf analysis turnaround' },
        { value: '24/7', label: 'Offline-ready browser care checklist' },
      ],
      capabilitiesTitle: 'Built for field work across farms and greenhouses',
      capabilitiesSubtitle:
        'Fast, legible tools designed for outdoor glare on mobile phones and clear planning on desktop.',
      capabilities: [
        {
          index: '01.',
          title: 'AI Leaf Disease & Pest Diagnosis',
          description:
            'Upload an image or capture directly from your phone camera. Gemini multimodal vision identifies the crop, highlights probable root causes, and outputs organic plus safe chemical remedies.',
          actionLabel: 'Open Plant Scanner',
          targetPage: 'diagnosis',
        },
        {
          index: '02.',
          title: 'Smart Watering & NPK Fertilizer Cycles',
          description:
            'Look up water volume per plant or square meter, optimal irrigation windows, and NPK ratios for Rice, Durian, Coffee, Tomato, Leafy Greens, and Dragon Fruit.',
          actionLabel: 'Open Crop Tracker',
          targetPage: 'tracker',
        },
        {
          index: '03.',
          title: '24/7 Farmer Help Center & Agronomy Desk',
          description:
            'Browse practical answers on fertilizer mixing, photo capture best practices, and submit field inquiries directly to agricultural extension specialists.',
          actionLabel: 'Contact Support',
          targetPage: 'contact',
        },
      ],
      orchardTitle: 'Consistent root-zone moisture and nutrient delivery',
      orchardBody:
        'Pairing early-morning drip irrigation with daily stage checklists curbs nitrogen leaching, suppresses soil-borne Phytophthora rot, and saves up to 30% dry-season water usage.',
      orchardImageAlt: 'Precision drip irrigation watering leafy vegetable beds and young orchard trees at sunrise',
      tipsTitle: 'Seasonal Farming Tips',
      tipsSubtitle: 'Filter practical agronomy guidance by weather conditions and soil priorities.',
      tipFilters: [
        { id: 'all', label: 'All Tips' },
        { id: 'rainy', label: 'Rainy Season' },
        { id: 'dry', label: 'Dry Season' },
        { id: 'soil', label: 'Soil & Root Health' },
      ],
      tips: [
        {
          id: 'tip-1',
          season: 'rainy',
          seasonLabel: 'Rainy Season',
          cropTag: 'Durian · Pepper · Dragon Fruit',
          title: 'Clear drainage furrows before multi-day heavy rain',
          detail:
            'Soil saturation lasting over 48 hours triggers Phytophthora root and trunk rot. Keep raised beds at least 25–30 cm above drainage channels and prune low canopy branches for airflow.',
          actionWindow: 'Weekly check',
        },
        {
          id: 'tip-2',
          season: 'rainy',
          seasonLabel: 'Rainy Season',
          cropTag: 'Rice · Tomato',
          title: 'Ease nitrogen top-dressing during overcast humid spells',
          detail:
            'Excess nitrogen when relative humidity stays above 85% creates soft foliage prone to rice blast and early blight. Supplement with Potassium and Silicon to strengthen cell walls.',
          actionWindow: 'Before top-dressing',
        },
        {
          id: 'tip-3',
          season: 'dry',
          seasonLabel: 'Dry Season',
          cropTag: 'Coffee · Leafy Greens',
          title: 'Irrigate between 06:00–08:30 AM and mulch root zones',
          detail:
            'Avoid overhead watering at midday heat to prevent root thermal shock and leaf margin scorch. A 5–7 cm organic straw mulch layer cuts surface evaporation by up to 35%.',
          actionWindow: 'Daily dry season',
        },
        {
          id: 'tip-4',
          season: 'soil',
          seasonLabel: 'Soil & Root Health',
          cropTag: 'All Crops',
          title: 'Test soil pH before applying granular NPK blends',
          detail:
            'Acidic soils below pH 5.0 lock out Phosphorus and Calcium. Apply agricultural lime (CaCO3) and Trichoderma-enriched compost 15 days ahead of mineral fertilizer.',
          actionWindow: 'Pre-season & post-harvest',
        },
      ],
    },
    diagnosis: {
      pageTitle: 'AI Plant Disease Diagnosis',
      pageSubtitle:
        'Capture or upload a clear close-up of affected leaves or stems in natural daylight for structured pathogen identification and treatment steps.',
      uploadBtn: 'Upload Photo',
      cameraBtn: 'Take Photo',
      clearBtn: 'Clear Photo',
      dropHint: 'Drag and drop a plant photo here, or choose from your device',
      supportedFormats: 'Supports JPG, PNG, WEBP · Frame affected leaf clearly',
      plantHintLabel: 'Crop Name Hint (Optional)',
      plantHintPlaceholder: 'e.g., Jasmine Rice, Ri6 Durian, Roma Tomato...',
      analyzeBtn: 'Analyze Plant',
      analyzingBtn: 'Analyzing leaf sample...',
      sampleSectionTitle: 'Quick Field Sample Previews',
      sampleSectionSubtitle:
        'Select any sample leaf below to preview the structured diagnosis layout immediately or run a live AI scan.',
      useSampleBtn: 'Preview Report',
      previewBadge: 'Sample Diagnosis Preview',
      emptyTitle: 'Ready for a plant leaf sample',
      emptyBody:
        'Upload or capture a photo and click "Analyze Plant" to inspect disease diagnosis, root causes, and organic/chemical treatment steps.',
      statusLabels: {
        healthy: 'Healthy',
        mild: 'Mild Issue',
        critical: 'Critical Alert',
      },
      cards: {
        plantLabel: 'Plant Identification',
        diseaseLabel: 'Detected Disease or Pest',
        confidenceLabel: 'Assessment Confidence',
        rootCauses: 'Root Causes',
        organicRemedies: 'Organic & Biological Remedies',
        chemicalRemedies: 'Targeted Chemical Care & Dosage',
        prevention: 'Prevention & Ongoing Care',
        goToTracker: 'Open Crop Care Tracker',
      },
      errorPrefix: 'Analysis could not be completed:',
    },
    tracker: {
      pageTitle: 'Crop Care Tracker',
      pageSubtitle:
        'Choose a crop and growth stage to review watering cycles, NPK fertilization plans, and save your field checklist.',
      selectCropLabel: '1. Select Crop',
      selectStageLabel: '2. Select Growth Stage',
      stageNames: {
        seedling: 'Seedling',
        vegetative: 'Vegetative',
        flowering: 'Flowering',
        fruiting: 'Fruiting',
      },
      cropMeta: {
        temp: 'Ideal Temperature',
        soilPh: 'Optimal Soil pH',
        stageWindow: 'Stage Duration',
      },
      wateringTitle: 'Watering Cycle',
      wateringFrequency: 'Frequency',
      wateringVolume: 'Water Volume',
      wateringTime: 'Best Time of Day',
      wateringMethod: 'Method & Drainage',
      fertilizingTitle: 'Fertilizing Cycle',
      npkLabel: 'Priority NPK Ratio',
      organicLabel: 'Organic & Bio-inputs',
      mineralLabel: 'Mineral & Micronutrients',
      intervalLabel: 'Application Interval',
      checklistTitle: 'Interactive Care Checklist',
      checklistSubtitle: 'Check off completed watering and fertilizing tasks (saved in localStorage).',
      resetChecklist: 'Reset Stage Tasks',
      addTaskPlaceholder: 'Add custom field task (e.g., Spray neem oil on row 4)...',
      addTaskBtn: 'Add Task',
      notesTitle: 'Field Care Notes',
      notesPlaceholder: 'Record weather observations, fertilizer batch notes, or early pest sightings...',
      notesSaved: 'Saved locally',
      progressLabel: 'Stage Completion',
    },
    contact: {
      pageTitle: 'Contact & Farmer Help Center',
      pageSubtitle:
        'Search common agronomy questions or send your field case directly to our extension specialists.',
      faqTitle: 'Frequently Asked Questions',
      faqSearchPlaceholder: 'Search questions (e.g., leaf scan, NPK, blast, soil pH)...',
      faqEmpty: 'No matching questions found. Please send your inquiry using the contact form.',
      faqs: [
        {
          id: 'faq-1',
          category: 'AI Scanning',
          question: 'How should I photograph a leaf for the highest AI diagnosis accuracy?',
          answer:
            'Shoot in bright, diffused morning light without harsh shadows. Fill 60–70% of the frame with the symptomatic leaf surface and keep the camera steady so lesion borders and spore textures remain sharp.',
        },
        {
          id: 'faq-2',
          category: 'AI Scanning',
          question: 'Can AgriCare AI tell nutrient deficiencies apart from fungal diseases?',
          answer:
            'Yes. Nutrient deficiencies typically cause symmetrical yellowing or interveinal chlorosis across older or newer leaves, while fungal infections produce concentric rings, spindle lesions, or localized water-soaked spots.',
        },
        {
          id: 'faq-3',
          category: 'Fertilizer & Spraying',
          question: 'Can I tank-mix foliar fertilizer with biological fungicides?',
          answer:
            'Avoid mixing copper-based fungicides or strong bactericides with live microbial products like Trichoderma or Bacillus, as they neutralize beneficial microbes. Space applications 5–7 days apart.',
        },
        {
          id: 'faq-4',
          category: 'App & Offline Use',
          question: 'Will my crop checklist and field notes persist if I close the browser?',
          answer:
            'Yes. All completed checklist tasks, custom items, and field notes in the Crop Care Tracker are saved automatically in your browser localStorage so they stay ready during field inspections.',
        },
      ],
      formTitle: 'Send an Agronomy Inquiry',
      formSubtitle: 'Our agricultural specialists respond within 24 business hours via phone or email.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Alex Nguyen',
      contactLabel: 'Phone Number or Email',
      contactPlaceholder: '+84 912 345 678 or farmer@example.com',
      topicLabel: 'Inquiry Topic',
      topics: [
        { value: 'disease', label: 'Plant disease & pest control advice' },
        { value: 'fertilizer', label: 'Fertilizer blending & soil recovery' },
        { value: 'irrigation', label: 'Water-saving irrigation scheduling' },
        { value: 'app', label: 'Application feedback & technical help' },
      ],
      messageLabel: 'Message Details',
      messagePlaceholder: 'Share your crop variety, acreage, and current symptoms or question...',
      submitBtn: 'Send Inquiry',
      submittingBtn: 'Sending...',
      successTitle: 'Inquiry Received',
      successBody: 'Your support reference number is',
      validation: {
        nameError: 'Please enter your full name (at least 2 characters).',
        contactError: 'Please provide a valid phone number or email address.',
        messageError: 'Please describe your question (at least 8 characters).',
      },
      channelsTitle: 'Direct Support Channels',
      channels: [
        {
          label: 'Agronomy Hotline',
          value: '1800 6889 (Toll-free)',
          note: 'Priority support for widespread pest or disease outbreaks',
        },
        {
          label: 'Specialist Email',
          value: 'hotro@agricare-ai.vn',
          note: 'Attach soil lab sheets or irrigation water test reports',
        },
        {
          label: 'Working Hours',
          value: '07:00 – 18:00 (Mon – Sat)',
          note: 'Extended Sunday coverage during peak planting seasons',
        },
        {
          label: 'Agricultural Extension Office',
          value: '45 Duong 3/2, Xuan Khanh, Ninh Kieu, Can Tho',
          note: 'Drop-off center for physical soil and leaf diagnostics',
        },
      ],
    },
    footer: {
      mission:
        'Smart agriculture platform helping growers detect crop diseases early with multimodal AI and standardize sustainable watering and fertilization cycles.',
      quickLinksTitle: 'Quick Links',
      supportTitle: 'Extension Desk',
      hotline: 'Hotline: 1800 6889',
      email: 'Email: hotro@agricare-ai.vn',
      hours: 'Hours: 07:00 – 18:00 (Mon – Sat)',
      office: 'Office: Ninh Kieu, Can Tho',
      copyright: '© 2026 AgriCare AI. Built for sustainable farming.',
    },
  },
};
