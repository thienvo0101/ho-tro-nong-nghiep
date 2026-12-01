import type { CropId, CropProfile } from '../types';

export const CROP_ORDER: CropId[] = [
  'rice',
  'durian',
  'coffee',
  'tomato',
  'greens',
  'dragonfruit',
];

export const CROPS_DATA: Record<CropId, CropProfile> = {
  rice: {
    id: 'rice',
    name: { vi: 'Lúa nước', en: 'Paddy Rice' },
    scientificName: 'Oryza sativa',
    idealTemp: '24–32°C',
    idealPh: '5.5–6.5',
    summary: {
      vi: 'Quản lý mực nước ngập-khô xen kẽ (AWD) và chia phân làm 3–4 đợt giúp đẻ nhánh khỏe, hạn chế đổ ngã và bệnh đạo ôn.',
      en: 'Alternate Wetting and Drying (AWD) water control paired with split nitrogen timing promotes sturdy tillering and blast resistance.',
    },
    stages: {
      seedling: {
        durationDays: '1–18d',
        watering: {
          frequency: { vi: 'Giữ ẩm đều mỗi 2–3 ngày', en: 'Keep moist every 2–3 days' },
          volume: { vi: '10–15 L/m² (lớp nước 1–2 cm)', en: '10–15 L/m² (1–2 cm film)' },
          bestTime: { vi: '06:00 – 08:00 sáng', en: '06:00 – 08:00 AM' },
          methodNote: {
            vi: 'Không để ngập sâu làm thối mầm hoặc ốc bươu vàng cắn phá.',
            en: 'Avoid deep flooding that suffocates seedlings or attracts golden apple snails.',
          },
        },
        fertilizing: {
          npkRatio: '16-16-8 + Lân lót',
          organicPlan: {
            vi: 'Bón lót phân hữu cơ vi sinh 500–700 kg/ha trước khi cày bừa cuối.',
            en: 'Incorporate 500–700 kg/ha bio-organic compost before final harrowing.',
          },
          mineralPlan: {
            vi: 'Bón nhử nhẹ 40–50 kg Urea + 100 kg Super Lân/ha sau sạ 7–10 ngày.',
            en: 'Light starter 40–50 kg Urea + 100 kg Super Phosphate/ha at day 7–10.',
          },
          interval: { vi: '1 lần bón lót + 1 lần bón nhử ngày 7–10', en: 'Basal + Day 7–10 starter' },
        },
        tasks: [
          { id: 'rice-s-1', category: 'water', label: { vi: 'Rút cạn nước mặt ruộng kiểm tra ốc bươu vàng', en: 'Drain surface water to scout for apple snails' } },
          { id: 'rice-s-2', category: 'fertilizer', label: { vi: 'Bón phân nhử đợt 1 kết hợp dặm lúa thưa', en: 'Apply starter fertilizer and gap-fill sparse patches' } },
          { id: 'rice-s-3', category: 'inspect', label: { vi: 'Kiểm tra bọ trĩ gây xoăn lá non', en: 'Inspect young leaves for thrips curling' } },
        ],
      },
      vegetative: {
        durationDays: '19–42d',
        watering: {
          frequency: { vi: 'Ngập nông 3–5 cm rồi rút khô 5 ngày', en: 'Shallow 3–5 cm flood, then 5-day drydown' },
          volume: { vi: '30–40 L/m² mỗi chu kỳ cấp nước', en: '30–40 L/m² per irrigation cycle' },
          bestTime: { vi: '05:30 – 08:30 sáng', en: '05:30 – 08:30 AM' },
          methodNote: {
            vi: 'Áp dụng tưới ngập-khô xen kẽ kích thích rễ ăn sâu, hạn chế đẻ nhánh vô hiệu.',
            en: 'Use AWD cycles to drive deeper roots and suppress unproductive late tillers.',
          },
        },
        fertilizing: {
          npkRatio: '20-10-10 + Silic',
          organicPlan: {
            vi: 'Phun chế phẩm Trichoderma hoặc axit humic 1 lần ở ngày 22.',
            en: 'Apply humic acid or Trichoderma foliar boost once around day 22.',
          },
          mineralPlan: {
            vi: 'Bón thúc đẻ nhánh 70–80 kg Urea + 30 kg Kali Clorua/ha ở ngày 20–25.',
            en: 'Top-dress 70–80 kg Urea + 30 kg KCl/ha at day 20–25.',
          },
          interval: { vi: 'Mỗi 15–18 ngày', en: 'Every 15–18 days' },
        },
        tasks: [
          { id: 'rice-v-1', category: 'water', label: { vi: 'Theo dõi ống đo mực nước AWD dưới -15 cm mới bơm lại', en: 'Re-flood only when AWD tube drops to -15 cm' } },
          { id: 'rice-v-2', category: 'fertilizer', label: { vi: 'So bảng màu lá lúa (LCC) trước khi bón thúc đạm', en: 'Check Leaf Color Chart before nitrogen top-dressing' } },
          { id: 'rice-v-3', category: 'inspect', label: { vi: 'Thăm đồng phát hiện sớm vết bệnh đạo ôn hình thoi', en: 'Scout for early diamond-shaped leaf blast lesions' } },
        ],
      },
      flowering: {
        durationDays: '43–68d',
        watering: {
          frequency: { vi: 'Giữ mực nước ổn định 3–5 cm liên tục', en: 'Maintain steady 3–5 cm water level' },
          volume: { vi: '35–45 L/m² mỗi tuần', en: '35–45 L/m² weekly' },
          bestTime: { vi: 'Sáng sớm hoặc chiều mát', en: 'Early morning or late afternoon' },
          methodNote: {
            vi: 'Tuyệt đối không để ruộng khô nứt nẻ lúc lúa làm đòng và trổ bông.',
            en: 'Never allow soil cracking during panicle initiation and heading.',
          },
        },
        fertilizing: {
          npkRatio: '15-5-20 + Bo/Kẽm',
          organicPlan: {
            vi: 'Phun phân bón lá rong biển + vi lượng Bo tăng tỷ lệ thụ phấn.',
            en: 'Foliar seaweed extract + Boron to boost spikelet fertility.',
          },
          mineralPlan: {
            vi: 'Bón đón đòng 60–80 kg NPK 15-5-20 + 40 kg Kali/ha ở ngày 42–45.',
            en: 'Panicle initiation dose: 60–80 kg NPK 15-5-20 + 40 kg KCl/ha at day 42–45.',
          },
          interval: { vi: '1 đợt bón đón đòng chính xác theo chồi cái', en: 'Single precision panicle-initiation dose' },
        },
        tasks: [
          { id: 'rice-fl-1', category: 'water', label: { vi: 'Duy trì mực nước 3–5 cm bảo vệ đòng non', en: 'Hold 3–5 cm standing water to protect panicles' } },
          { id: 'rice-fl-2', category: 'fertilizer', label: { vi: 'Bón đón đòng khi đòng dài 1–2 mm', en: 'Apply panicle fertilizer at 1–2 mm panicle primordia' } },
          { id: 'rice-fl-3', category: 'inspect', label: { vi: 'Kiểm tra rầy nâu và sâu cuốn lá ở tầng lá đòng', en: 'Monitor brown planthopper and leaf folder on flag leaves' } },
        ],
      },
      fruiting: {
        durationDays: '69–98d',
        watering: {
          frequency: { vi: 'Rút nước dần 10–14 ngày trước thu hoạch', en: 'Drain gradually 10–14 days pre-harvest' },
          volume: { vi: '20 L/m² giai đoạn ngậm sữa, sau đó ngưng', en: '20 L/m² at milk stage, then stop' },
          bestTime: { vi: '06:00 – 08:00 sáng', en: '06:00 – 08:00 AM' },
          methodNote: {
            vi: 'Rút nước sớm vừa giúp chắc hạt, vừa giúp máy gặt đập liên hợp di chuyển dễ dàng.',
            en: 'Pre-harvest drainage hardens grains and supports combine harvester traction.',
          },
        },
        fertilizing: {
          npkRatio: '0-0-60 (Kali) + Silic',
          organicPlan: {
            vi: 'Ngưng bón đạm hoàn toàn để tránh xanh lá muộn và lem lép hạt.',
            en: 'Halt all nitrogen inputs to prevent delayed maturity and grain discoloration.',
          },
          mineralPlan: {
            vi: 'Phun Kali trắng + Silic nhẹ lúc lúa cong trái me nếu cần tăng trọng lượng hạt.',
            en: 'Optional foliar Potassium + Silicon at dough stage for grain weight.',
          },
          interval: { vi: '1 lần duy nhất lúc lúa vào chắc', en: 'One finishing spray at milk-dough stage' },
        },
        tasks: [
          { id: 'rice-fr-1', category: 'water', label: { vi: 'Mở cống rút cạn nước ruộng trước ngày thu hoạch 10 ngày', en: 'Open field outlets 10 days before harvest' } },
          { id: 'rice-fr-2', category: 'inspect', label: { vi: 'Kiểm tra đạo ôn cổ bông và bệnh vàng chín sớm', en: 'Inspect panicle necks for neck blast' } },
          { id: 'rice-fr-3', category: 'fertilizer', label: { vi: 'Đảm bảo cách ly phân bón & thuốc đủ 14 ngày trước gặt', en: 'Verify 14-day pre-harvest safety interval' } },
        ],
      },
    },
  },
  durian: {
    id: 'durian',
    name: { vi: 'Sầu riêng', en: 'Durian' },
    scientificName: 'Durio zibethinus',
    idealTemp: '24–30°C',
    idealPh: '5.5–6.5',
    summary: {
      vi: 'Cây nhạy cảm úng rễ và xì mủ Phytophthora. Cần kiểm soát ẩm độ đất chặt chẽ khi siết nước tạo mầm hoa và nuôi trái.',
      en: 'Highly sensitive to root waterlogging and Phytophthora gummosis. Precise moisture control is critical for floral induction and fruit fill.',
    },
    stages: {
      seedling: {
        durationDays: '1–12m',
        watering: {
          frequency: { vi: '2–3 ngày/lần (mùa khô)', en: 'Every 2–3 days (dry season)' },
          volume: { vi: '15–25 L/gốc', en: '15–25 L/tree' },
          bestTime: { vi: '06:30 – 08:30 sáng', en: '06:30 – 08:30 AM' },
          methodNote: {
            vi: 'Tưới béc xoay quanh tán lá, không tưới trực tiếp mạnh vào cổ rễ.',
            en: 'Use micro-sprinklers under the drip line; avoid jetting water onto the trunk collar.',
          },
        },
        fertilizing: {
          npkRatio: '30-10-10 + Humic',
          organicPlan: {
            vi: 'Bón 3–5 kg phân chuồng hoai mục + Trichoderma mỗi 3 tháng quanh hình chiếu tán.',
            en: 'Apply 3–5 kg aged compost + Trichoderma every 3 months along drip line.',
          },
          mineralPlan: {
            vi: 'Tưới NPK 30-10-10 pha loãng (50–80g/gốc) kết hợp Humic kích rễ cám.',
            en: 'Drench 50–80g NPK 30-10-10 per tree paired with humic acid.',
          },
          interval: { vi: 'Mỗi 20–25 ngày', en: 'Every 20–25 days' },
        },
        tasks: [
          { id: 'dur-s-1', category: 'water', label: { vi: 'Kiểm tra lưới che nắng 50% cho cây mới trồng dưới 6 tháng', en: 'Check 50% shade netting for saplings under 6 months' } },
          { id: 'dur-s-2', category: 'fertilizer', label: { vi: 'Tưới kích rễ Humic + amino acid khi cây chuẩn bị đi cơi đọt', en: 'Drench Humic + amino acids ahead of new leaf flush' } },
          { id: 'dur-s-3', category: 'inspect', label: { vi: 'Phòng rầy nhảy và nhện đỏ trên cơi đọt non', en: 'Scout new flushes for psyllids and red spider mites' } },
        ],
      },
      vegetative: {
        durationDays: '1–3y',
        watering: {
          frequency: { vi: '3–4 ngày/lần', en: 'Every 3–4 days' },
          volume: { vi: '40–60 L/gốc', en: '40–60 L/tree' },
          bestTime: { vi: '06:00 – 09:00 sáng', en: '06:00 – 09:00 AM' },
          methodNote: {
            vi: 'Giữ mô đất thông thoáng; xới nhẹ bề mặt ngoài tán để rễ hô hấp tốt.',
            en: 'Maintain well-drained mounds and keep trunk collars free of wet weeds.',
          },
        },
        fertilizing: {
          npkRatio: '20-10-10 + Mg/Zn',
          organicPlan: {
            vi: '10–15 kg phân hữu cơ nở hoặc phân trùn quế/gốc vào đầu và cuối mùa mưa.',
            en: '10–15 kg organic pellets or vermicompost/tree at start and end of rains.',
          },
          mineralPlan: {
            vi: '300–500g NPK 20-10-10 + TE theo từng cơi đọt.',
            en: '300–500g NPK 20-10-10 + trace elements per leaf flush.',
          },
          interval: { vi: 'Mỗi 30–40 ngày (theo cơi đọt)', en: 'Every 30–40 days (per flush)' },
        },
        tasks: [
          { id: 'dur-v-1', category: 'inspect', label: { vi: 'Quét vôi hoặc chế phẩm gốc đồng phòng nứt thân xì mủ', en: 'Inspect trunk bark for early Phytophthora oozing' } },
          { id: 'dur-v-2', category: 'fertilizer', label: { vi: 'Bón thúc nuôi cơi đọt đồng loạt để chuẩn bị tạo tán', en: 'Feed evenly to synchronize canopy leaf flushes' } },
          { id: 'dur-v-3', category: 'water', label: { vi: 'Vệ sinh rãnh thoát nước quanh vườn', en: 'Clear orchard perimeter drainage ditches' } },
        ],
      },
      flowering: {
        durationDays: '45–60d',
        watering: {
          frequency: { vi: 'Siết nước 10–14 ngày rồi nhấp nước 2 ngày/lần', en: 'Dry-stress 10–14d, then pulse every 2 days' },
          volume: { vi: '30–50 L/gốc (chỉ tưới 30–50% định mức khi mắt cua sáng)', en: '30–50 L/tree (30–50% rate once buds emerge)' },
          bestTime: { vi: '06:00 – 08:00 sáng', en: '06:00 – 08:00 AM' },
          methodNote: {
            vi: 'Khi mắt cua dài 2–3 cm mới tăng nước từ từ để tránh rụng bông hàng loạt.',
            en: 'Increase water gradually once flower buds reach 2–3 cm to avoid bud drop.',
          },
        },
        fertilizing: {
          npkRatio: '10-50-17 / 15-30-15 + Bo',
          organicPlan: {
            vi: 'Ngưng bón đạm hữu cơ giàu N; bổ sung humic + rong biển nhẹ khi nhú mắt cua.',
            en: 'Pause high-N compost; apply light seaweed + Boron at bud break.',
          },
          mineralPlan: {
            vi: 'Bón 500–800g lân cao (10-50-17) phân hóa mầm hoa, sau đó phun Canxi-Bo trước xả nhị.',
            en: 'Apply 500–800g high-P (10-50-17) for flower induction, then foliar Ca-B pre-anthesis.',
          },
          interval: { vi: 'Theo mốc mắt cua & trước nở hoa 7 ngày', en: 'At bud emergence & 7d pre-bloom' },
        },
        tasks: [
          { id: 'dur-fl-1', category: 'water', label: { vi: 'Giảm nước còn 30% khi hoa chuẩn bị xả nhị để hạt phấn khỏe', en: 'Reduce irrigation to 30% just before bloom for viable pollen' } },
          { id: 'dur-fl-2', category: 'inspect', label: { vi: 'Tỉa bớt bông ở đầu cành yếu, giữ 1–2 chùm/vị trí', en: 'Thin weak tip clusters, keeping 1–2 clusters per node' } },
          { id: 'dur-fl-3', category: 'fertilizer', label: { vi: 'Phun Canxi-Bo chống rụng cuống hoa', en: 'Spray Calcium-Boron to strengthen flower pedicels' } },
        ],
      },
      fruiting: {
        durationDays: '95–115d',
        watering: {
          frequency: { vi: '2 ngày/lần đều đặn, giảm 10 ngày trước cắt trái', en: 'Every 2 days steady; taper 10d pre-harvest' },
          volume: { vi: '80–120 L/gốc (cây trưởng thành)', en: '80–120 L/tree (mature bearing tree)' },
          bestTime: { vi: '06:00 – 08:30 sáng', en: '06:00 – 08:30 AM' },
          methodNote: {
            vi: 'Tránh sốc nước đột ngột gây nứt gai, rụng trái non hoặc sượng cơm.',
            en: 'Avoid sudden irrigation swings that trigger fruit drop or wet-core pulp.',
          },
        },
        fertilizing: {
          npkRatio: '12-11-18 -> 15-5-25',
          organicPlan: {
            vi: 'Tưới đạm cá hoặc phân hữu cơ lỏng 15 ngày/lần ở giai đoạn trái bằng nắm tay.',
            en: 'Drench liquid fish hydrolysate every 15 days during rapid fruit swell.',
          },
          mineralPlan: {
            vi: 'Giai đoạn 30–65 ngày: NPK 12-11-18; giai đoạn 70–95 ngày: tăng Kali (15-5-25) lên cơm vàng.',
            en: 'Day 30–65: NPK 12-11-18; Day 70–95: high-K (15-5-25) for creamy pulp quality.',
          },
          interval: { vi: 'Mỗi 15–20 ngày', en: 'Every 15–20 days' },
        },
        tasks: [
          { id: 'dur-fr-1', category: 'inspect', label: { vi: 'Buộc dây neo cành mang trái và tỉa trái méo lúc 25 ngày', en: 'Tie support ropes on heavy limbs and thin misshapen fruit at day 25' } },
          { id: 'dur-fr-2', category: 'fertilizer', label: { vi: 'Chuyển sang NPK giàu Kali + Sunfat magie ở ngày 70 sau đậu', en: 'Switch to high-Potassium + MgSO4 at day 70 post-set' } },
          { id: 'dur-fr-3', category: 'water', label: { vi: 'Giảm lượng tưới 40% trong 10 ngày cuối trước thu hoạch', en: 'Cut irrigation by 40% during final 10 days before harvest' } },
        ],
      },
    },
  },
  coffee: {
    id: 'coffee',
    name: { vi: 'Cà phê', en: 'Coffee' },
    scientificName: 'Coffea canephora / arabica',
    idealTemp: '20–28°C',
    idealPh: '5.5–6.2',
    summary: {
      vi: 'Tưới kích hoa đúng thời điểm phân hóa mầm ngủ và chia 4 đợt NPK theo mùa mưa giúp nhân chắc, hạn chế rụng quả sinh lý.',
      en: 'Timed blossom irrigation breaks bud dormancy evenly, while 4 rainy-season NPK splits maximize cherry fill and reduce drop.',
    },
    stages: {
      seedling: {
        durationDays: '1–10m',
        watering: {
          frequency: { vi: '2–3 ngày/lần', en: 'Every 2–3 days' },
          volume: { vi: '4–6 L/gốc', en: '4–6 L/plant' },
          bestTime: { vi: '06:30 – 08:30 sáng', en: '06:30 – 08:30 AM' },
          methodNote: {
            vi: 'Giữ đất ẩm tơi quanh bầu cây mới hạ thổ, phủ cỏ khô giữ ẩm bồn.',
            en: 'Keep rootball soil moist and mulch basins with dry grass.',
          },
        },
        fertilizing: {
          npkRatio: '20-20-15 + Hữu cơ',
          organicPlan: {
            vi: '5–8 kg phân chuồng ủ hoai mục trộn trong hố trồng ban đầu.',
            en: '5–8 kg composted manure mixed into planting hole.',
          },
          mineralPlan: {
            vi: '30–50g NPK 20-20-15/gốc chia nhỏ pha tưới hoặc rải quanh tán.',
            en: '30–50g NPK 20-20-15/plant applied in shallow ring.',
          },
          interval: { vi: 'Mỗi 30 ngày trong mùa mưa', en: 'Every 30 days during wet season' },
        },
        tasks: [
          { id: 'cof-s-1', category: 'water', label: { vi: 'Tủ gốc bằng thân lá khô cách gốc 10 cm', en: 'Mulch basin keeping 10 cm clearance from stem' } },
          { id: 'cof-s-2', category: 'inspect', label: { vi: 'Kiểm tra rệp sáp hại rễ và chồi non', en: 'Check root collars and shoots for mealybugs' } },
        ],
      },
      vegetative: {
        durationDays: '1–2y',
        watering: {
          frequency: { vi: '10–14 ngày/lần mùa khô', en: 'Every 10–14 days in dry season' },
          volume: { vi: '150–250 L/gốc/lần (tưới bồn)', en: '150–250 L/tree/session (basin)' },
          bestTime: { vi: 'Sáng sớm hoặc chiều mát', en: 'Early morning or cool evening' },
          methodNote: {
            vi: 'Làm bồn rộng bằng tán lá để gom nước tưới thấm sâu tầng rễ 30–40 cm.',
            en: 'Shape basins to canopy width so water percolates 30–40 cm deep.',
          },
        },
        fertilizing: {
          npkRatio: '20-10-10 + Trung vi lượng',
          organicPlan: {
            vi: '10 kg phân hữu cơ vi sinh/gốc đầu mùa mưa.',
            en: '10 kg bio-organic compost/tree at onset of rains.',
          },
          mineralPlan: {
            vi: '200–350g NPK 20-10-10/gốc chia 3 lần đầu–giữa–cuối mùa mưa.',
            en: '200–350g NPK 20-10-10/tree split 3 times across rainy season.',
          },
          interval: { vi: 'Mỗi 60 ngày', en: 'Every 60 days' },
        },
        tasks: [
          { id: 'cof-v-1', category: 'inspect', label: { vi: 'Tỉa cành vượt, cành tăm giữ bộ khung tán cân đối', en: 'Prune vertical suckers and weak interior shoots' } },
          { id: 'cof-v-2', category: 'fertilizer', label: { vi: 'Bón phân đợt đầu mưa khi đất đủ ẩm', en: 'Apply first rainy-season NPK once soil moisture is steady' } },
        ],
      },
      flowering: {
        durationDays: '30–45d',
        watering: {
          frequency: { vi: '20–25 ngày/lần (đợt tưới kích hoa)', en: 'Every 20–25 days (blossom flush)' },
          volume: { vi: '350–450 L/gốc/đợt tưới bồn', en: '350–450 L/tree per blossom cycle' },
          bestTime: { vi: '06:00 – 09:00 sáng', en: '06:00 – 09:00 AM' },
          methodNote: {
            vi: 'Chỉ tưới đẫm khi 80% mầm hoa đã chuyển trắng ngà (mỏ sẻ) để hoa nở rộ đồng loạt.',
            en: 'Irrigate deeply only when 80% of flower buds turn ivory-white for uniform bloom.',
          },
        },
        fertilizing: {
          npkRatio: '16-16-8 + Bo/Kẽm',
          organicPlan: {
            vi: 'Bổ sung humic pha tưới nhẹ kết hợp đợt nước tưới kích hoa thứ 2.',
            en: 'Add soluble humic acid with the second post-bloom irrigation.',
          },
          mineralPlan: {
            vi: '300–400g phân mùa khô (Urea + Lân + Kali tỷ lệ cân đối) + phun Bo-Zn.',
            en: '300–400g dry-season balanced NPK + foliar Boron-Zinc spray.',
          },
          interval: { vi: 'Theo đợt tưới nước lần 1 & lần 2', en: 'Paired with 1st & 2nd blossom waterings' },
        },
        tasks: [
          { id: 'cof-fl-1', category: 'water', label: { vi: 'Kiểm tra độ phân hóa mầm hoa đủ điều kiện trước khi bơm nước', en: 'Verify flower bud maturity before triggering blossom irrigation' } },
          { id: 'cof-fl-2', category: 'fertilizer', label: { vi: 'Phun Bo + Kẽm giúp tăng tỷ lệ đậu quả non', en: 'Apply foliar Boron + Zinc to improve fruit set' } },
        ],
      },
      fruiting: {
        durationDays: '180–240d',
        watering: {
          frequency: { vi: 'Tận dụng mưa tự nhiên; tưới bổ sung nếu hạn bà chằn > 15 ngày', en: 'Rain-fed; supplement if mid-season drought exceeds 15 days' },
          volume: { vi: '250–300 L/gốc khi hạn giữa vụ', en: '250–300 L/tree during mid-season dry spells' },
          bestTime: { vi: '06:00 – 08:30 sáng', en: '06:00 – 08:30 AM' },
          methodNote: {
            vi: 'Đảm bảo thoát nước tốt để tránh bệnh rỉ sắt và nấm hồng trong mùa mưa.',
            en: 'Maintain airflow and drainage to curb coffee leaf rust and pink disease.',
          },
        },
        fertilizing: {
          npkRatio: '16-8-16 -> 15-5-20',
          organicPlan: {
            vi: 'Bón 10–15 kg phân hữu cơ ủ vỏ cà phê + Trichoderma vào đầu mùa mưa.',
            en: 'Apply 10–15 kg composted coffee-husk organic matter + Trichoderma.',
          },
          mineralPlan: {
            vi: 'Chia 3 đợt: đầu mưa (16-16-8), giữa mưa (16-8-16), cuối mưa (15-5-20) tổng 1.2–1.5 kg/gốc.',
            en: '3 splits: early rain (16-16-8), mid-rain (16-8-16), late rain (15-5-20), 1.2–1.5 kg/tree total.',
          },
          interval: { vi: 'Mỗi 45–60 ngày trong mùa mưa', en: 'Every 45–60 days during rainy season' },
        },
        tasks: [
          { id: 'cof-fr-1', category: 'fertilizer', label: { vi: 'Bón tăng Kali đợt cuối mùa mưa để chắc nhân', en: 'Apply high-Potassium late-rain dose for dense bean fill' } },
          { id: 'cof-fr-2', category: 'inspect', label: { vi: 'Theo dõi mọt đục quả và bệnh rỉ sắt mặt dưới lá', en: 'Scout for coffee berry borer and underside leaf rust' } },
        ],
      },
    },
  },
  tomato: {
    id: 'tomato',
    name: { vi: 'Cà chua', en: 'Tomato' },
    scientificName: 'Solanum lycopersicum',
    idealTemp: '18–27°C',
    idealPh: '6.0–6.8',
    summary: {
      vi: 'Tưới nhỏ giọt vào gốc tránh làm ướt lá buổi chiều tối để phòng đốm vòng và mốc sương; bổ sung Canxi đều tránh thối đít trái.',
      en: 'Root-zone drip watering keeps foliage dry to prevent early/late blight, while steady Calcium prevents blossom-end rot.',
    },
    stages: {
      seedling: {
        durationDays: '1–25d',
        watering: {
          frequency: { vi: '1–2 ngày/lần (phun sương nhẹ)', en: 'Every 1–2 days (fine mist)' },
          volume: { vi: '1.5–2.5 L/m² khay ươm', en: '1.5–2.5 L/m² seedbed' },
          bestTime: { vi: '07:00 – 08:30 sáng', en: '07:00 – 08:30 AM' },
          methodNote: {
            vi: 'Đặt giá thể ráo nước trước tối để phòng bệnh lở cổ rễ cây con.',
            en: 'Ensure surface dries before nightfall to prevent damping-off.',
          },
        },
        fertilizing: {
          npkRatio: '15-30-15 + Rong biển',
          organicPlan: {
            vi: 'Trộn 30% phân trùn quế hoặc mụn dừa xử lý vào giá thể ươm.',
            en: 'Blend 30% vermicompost into buffered coco-peat seedling mix.',
          },
          mineralPlan: {
            vi: 'Tưới loãng NPK 15-30-15 (1g/lít nước) lúc cây có 2–3 lá thật.',
            en: 'Drench dilute NPK 15-30-15 (1 g/L) at 2–3 true leaves.',
          },
          interval: { vi: 'Mỗi 7 ngày', en: 'Every 7 days' },
        },
        tasks: [
          { id: 'tom-s-1', category: 'water', label: { vi: 'Chỉ tưới vào buổi sáng, giữ bề mặt khay ươm ráo lúc chiều tối', en: 'Water mornings only so trays dry before evening' } },
          { id: 'tom-s-2', category: 'inspect', label: { vi: 'Đặt bẫy dính vàng kiểm soát bọ phấn trắng truyền virus xoăn lá', en: 'Hang yellow sticky traps for whiteflies' } },
        ],
      },
      vegetative: {
        durationDays: '26–45d',
        watering: {
          frequency: { vi: '2 ngày/lần (tưới nhỏ giọt)', en: 'Every 2 days (drip)' },
          volume: { vi: '0.8–1.2 L/cây/lần', en: '0.8–1.2 L/plant/session' },
          bestTime: { vi: '06:30 – 08:30 sáng', en: '06:30 – 08:30 AM' },
          methodNote: {
            vi: 'Phủ màng phủ nông nghiệp hạn chế cỏ dại và nấm từ đất bắn lên lá gốc.',
            en: 'Use mulch film to block soil-splash fungal spores onto lower leaves.',
          },
        },
        fertilizing: {
          npkRatio: '20-20-20 + Ca-Mg',
          organicPlan: {
            vi: 'Bón lót 1.5–2 kg phân hữu cơ hoai/m² luống + Trichoderma trước khi trồng.',
            en: 'Basal 1.5–2 kg compost/m² + Trichoderma before transplanting.',
          },
          mineralPlan: {
            vi: 'Bón thúc 10–15g NPK 20-20-20/gốc kết hợp Canxi Nitrat nhẹ.',
            en: 'Side-dress 10–15g NPK 20-20-20/plant plus light Calcium Nitrate.',
          },
          interval: { vi: 'Mỗi 10–12 ngày', en: 'Every 10–12 days' },
        },
        tasks: [
          { id: 'tom-v-1', category: 'inspect', label: { vi: 'Làm giàn chữ A và tỉa chồi nách dưới chùm hoa đầu tiên', en: 'Stake trellises and prune suckers below first flower truss' } },
          { id: 'tom-v-2', category: 'inspect', label: { vi: 'Tỉa bỏ lá già chạm đất giúp luống thông thoáng', en: 'Remove bottom leaves touching soil for airflow' } },
        ],
      },
      flowering: {
        durationDays: '46–65d',
        watering: {
          frequency: { vi: 'Hằng ngày hoặc cách ngày tùy nắng', en: 'Daily or every 2 days' },
          volume: { vi: '1.2–1.8 L/cây', en: '1.2–1.8 L/plant' },
          bestTime: { vi: '06:00 – 08:00 sáng', en: '06:00 – 08:00 AM' },
          methodNote: {
            vi: 'Duy trì độ ẩm đất ổn định 65–70%, tránh khô hạn làm rụng hoa.',
            en: 'Hold steady 65–70% soil moisture to prevent blossom drop.',
          },
        },
        fertilizing: {
          npkRatio: '15-15-30 + Canxi-Bo',
          organicPlan: {
            vi: 'Tưới dịch chuối hoặc phân cá pha loãng 1 lần/tuần.',
            en: 'Weekly dilute potassium-rich organic banana/fish liquid feed.',
          },
          mineralPlan: {
            vi: '15–20g NPK 15-15-30/cây + phun Canxi-Bo khi chùm hoa 2–3 bắt đầu nở.',
            en: '15–20g NPK 15-15-30/plant + foliar Ca-B at 2nd–3rd truss bloom.',
          },
          interval: { vi: 'Mỗi 7–10 ngày', en: 'Every 7–10 days' },
        },
        tasks: [
          { id: 'tom-fl-1', category: 'fertilizer', label: { vi: 'Bổ sung Canxi Nitrat định kỳ ngăn thối đít trái sớm', en: 'Apply Calcium Nitrate to prevent blossom-end rot' } },
          { id: 'tom-fl-2', category: 'inspect', label: { vi: 'Rung nhẹ dây giàn vào 09:00 sáng hỗ trợ thụ phấn', en: 'Gently vibrate trellis wires at 9 AM to aid pollination' } },
        ],
      },
      fruiting: {
        durationDays: '66–110d',
        watering: {
          frequency: { vi: 'Hằng ngày (chia 2 lần nhỏ nếu nắng gắt)', en: 'Daily (split twice in high heat)' },
          volume: { vi: '1.8–2.5 L/cây/ngày', en: '1.8–2.5 L/plant/day' },
          bestTime: { vi: '06:00 – 08:00 sáng', en: '06:00 – 08:00 AM' },
          methodNote: {
            vi: 'Tưới đều mỗi ngày giúp trái không bị nứt vỏ khi chuyển đỏ.',
            en: 'Consistent daily moisture stops fruit cracking as tomatoes ripen.',
          },
        },
        fertilizing: {
          npkRatio: '12-10-30 + Kali Sunfat',
          organicPlan: {
            vi: 'Bổ sung humic + kali hữu cơ giúp trái ngọt và bóng vỏ.',
            en: 'Humic + organic potassium boost for Brix sweetness and skin sheen.',
          },
          mineralPlan: {
            vi: '20g NPK 12-10-30/cây mỗi 10 ngày; giảm đạm khi trái bước vào thu hoạch.',
            en: '20g NPK 12-10-30/plant every 10 days; taper nitrogen during harvest.',
          },
          interval: { vi: 'Mỗi 7–10 ngày', en: 'Every 7–10 days' },
        },
        tasks: [
          { id: 'tom-fr-1', category: 'inspect', label: { vi: 'Kiểm tra sâu đục quả và đốm vòng trên lá tầng giữa', en: 'Inspect mid-canopy leaves for early blight and fruitworms' } },
          { id: 'tom-fr-2', category: 'water', label: { vi: 'Không tưới quá đẫm ngay trước khi hái trái chín', en: 'Avoid over-watering immediately before picking ripe fruit' } },
        ],
      },
    },
  },
  greens: {
    id: 'greens',
    name: { vi: 'Rau ăn lá', en: 'Leafy Greens' },
    scientificName: 'Brassica / Lactuca spp.',
    idealTemp: '18–28°C',
    idealPh: '6.0–6.8',
    summary: {
      vi: 'Chu kỳ ngắn 28–40 ngày, ưu tiên phân hữu cơ ủ hoai và ngưng phân hóa học tối thiểu 7–10 ngày trước thu hoạch để đảm bảo an toàn dư lượng nitrat.',
      en: 'Fast 28–40 day cycle relying on composted organics and a strict 7–10 day pre-harvest mineral-N withdrawal window.',
    },
    stages: {
      seedling: {
        durationDays: '1–10d',
        watering: {
          frequency: { vi: '2 lần/ngày (sáng sớm & chiều mát)', en: 'Twice daily (morning & late afternoon)' },
          volume: { vi: '2–3 L/m² (phun sương hạt mịn)', en: '2–3 L/m² (fine mist)' },
          bestTime: { vi: '06:30 sáng & 16:30 chiều', en: '06:30 AM & 04:30 PM' },
          methodNote: {
            vi: 'Phun hạt nước mịn để không làm dập lá mầm hoặc trôi hạt giống.',
            en: 'Use fine rose nozzles so seeds are not washed out or seedlings flattened.',
          },
        },
        fertilizing: {
          npkRatio: 'Giá thể giàu mùn (không thúc NPK)',
          organicPlan: {
            vi: 'Trộn 2 kg phân trùn quế hoặc phân bò ủ hoai/m² mặt luống trước gieo.',
            en: 'Top-blend 2 kg vermicompost/m² into seedbed before sowing.',
          },
          mineralPlan: {
            vi: 'Chưa dùng phân hóa học trong 10 ngày đầu để tránh cháy rễ mầm.',
            en: 'Avoid synthetic granules during first 10 days to protect tender roots.',
          },
          interval: { vi: '1 lần trộn lót trước gieo', en: 'Single pre-sow bed incorporation' },
        },
        tasks: [
          { id: 'grn-s-1', category: 'water', label: { vi: 'Kiểm tra ẩm độ mặt luống không bị đóng váng', en: 'Keep soil surface moist without crusting' } },
          { id: 'grn-s-2', category: 'inspect', label: { vi: 'Phủ lưới chắn côn trùng ngăn bọ nhảy ăn lá mầm', en: 'Secure insect mesh against flea beetles' } },
        ],
      },
      vegetative: {
        durationDays: '11–25d',
        watering: {
          frequency: { vi: '1–2 lần/ngày', en: '1–2 times/day' },
          volume: { vi: '4–6 L/m²/ngày', en: '4–6 L/m²/day' },
          bestTime: { vi: '06:00 – 08:00 sáng', en: '06:00 – 08:00 AM' },
          methodNote: {
            vi: 'Đủ ẩm giúp lá giòn, không bị xơ cứng hoặc đắng vị.',
            en: 'Consistent moisture keeps leaves crisp and prevents bitterness.',
          },
        },
        fertilizing: {
          npkRatio: '20-10-10 + Đạm cá',
          organicPlan: {
            vi: 'Tưới đạm cá hoặc dịch trùn quế pha loãng 1:100 mỗi 5 ngày.',
            en: 'Drench 1:100 fish hydrolysate or worm tea every 5 days.',
          },
          mineralPlan: {
            vi: 'Bón thúc nhẹ 15–20g NPK 20-10-10/m² ở ngày 12 và ngày 18 (hoặc bỏ qua nếu trồng hữu cơ).',
            en: 'Optional 15–20g NPK 20-10-10/m² at day 12 & 18 (omit for organic).',
          },
          interval: { vi: 'Mỗi 5–7 ngày', en: 'Every 5–7 days' },
        },
        tasks: [
          { id: 'grn-v-1', category: 'inspect', label: { vi: 'Tỉa thưa cây mọc dày ở ngày 14 để luống thoáng', en: 'Thin overcrowded seedlings at day 14' } },
          { id: 'grn-v-2', category: 'fertilizer', label: { vi: 'Tưới rửa lá bằng nước sạch sau khi tưới phân lỏng', en: 'Rinse leaves with plain water after liquid feeding' } },
        ],
      },
      flowering: {
        durationDays: '26–32d (Cận thu hoạch)',
        watering: {
          frequency: { vi: '1 lần/ngày vào sáng sớm', en: 'Once daily in early morning' },
          volume: { vi: '4–5 L/m²', en: '4–5 L/m²' },
          bestTime: { vi: '06:00 – 07:30 sáng', en: '06:00 – 07:30 AM' },
          methodNote: {
            vi: 'Với rau ăn lá, giai đoạn này cần thu hoạch trước khi cây trổ ngồng hoa làm già lá.',
            en: 'Harvest leafy greens before bolting/flowering turns foliage fibrous.',
          },
        },
        fertilizing: {
          npkRatio: 'Ngưng phân đạm (cách ly)',
          organicPlan: {
            vi: 'Chỉ tưới nước sạch hoặc chế phẩm sinh học cách ly đúng quy định.',
            en: 'Switch to clean water only during the pre-harvest safety window.',
          },
          mineralPlan: {
            vi: 'Ngưng hoàn toàn phân khoáng NPK ít nhất 7–10 ngày trước thu hoạch.',
            en: 'Withdraw all mineral fertilizers 7–10 days before harvest.',
          },
          interval: { vi: 'Giai đoạn cách ly an toàn', en: 'Pre-harvest withdrawal period' },
        },
        tasks: [
          { id: 'grn-fl-1', category: 'fertilizer', label: { vi: 'Đánh dấu ngày ngưng phân để đảm bảo dư lượng nitrat an toàn', en: 'Log nitrogen cutoff date for safe nitrate levels' } },
          { id: 'grn-fl-2', category: 'inspect', label: { vi: 'Kiểm tra sâu xanh bướm trắng và thối nhũn gốc', en: 'Inspect bases for soft rot and cabbage worms' } },
        ],
      },
      fruiting: {
        durationDays: '33–40d (Thu hoạch / Để giống)',
        watering: {
          frequency: { vi: 'Giảm nước trước hái 12 giờ', en: 'Withhold water 12h pre-harvest' },
          volume: { vi: '2–3 L/m² nếu giữ cây để giống', en: '2–3 L/m² if holding seed plants' },
          bestTime: { vi: 'Thu hoạch lúc 05:30 – 07:30 sáng', en: 'Harvest 05:30 – 07:30 AM' },
          methodNote: {
            vi: 'Thu hoạch vào sáng sớm khi lá còn tươi mát, dễ bảo quản sau thu hoạch.',
            en: 'Early-morning harvest preserves crisp turgor and shelf life.',
          },
        },
        fertilizing: {
          npkRatio: '0-0-0 (Chỉ nước sạch)',
          organicPlan: {
            vi: 'Thu gom tàn dư thực vật sau lứa để ủ phân compost.',
            en: 'Compost crop trimmings after harvest for next bed prep.',
          },
          mineralPlan: {
            vi: 'Không bón phân trong giai đoạn thu hoạch.',
            en: 'Zero fertilizer application during harvest.',
          },
          interval: { vi: 'Chuẩn bị cải tạo luống vụ mới', en: 'Prepare bed rotation' },
        },
        tasks: [
          { id: 'grn-fr-1', category: 'inspect', label: { vi: 'Thu hoạch dứt điểm trước khi cây vươn ngồng hoa', en: 'Complete harvest before bolting occurs' } },
          { id: 'grn-fr-2', category: 'fertilizer', label: { vi: 'Phơi ải đất 3–5 ngày và bổ sung vôi trước lứa mới', en: 'Solarize bed 3–5 days and lime before replanting' } },
        ],
      },
    },
  },
  dragonfruit: {
    id: 'dragonfruit',
    name: { vi: 'Thanh long', en: 'Dragon Fruit' },
    scientificName: 'Selenicereus undatus',
    idealTemp: '22–34°C',
    idealPh: '5.5–6.5',
    summary: {
      vi: 'Cây họ xương rồng có bộ rễ ăn nông; cần giữ ẩm tầng mặt vừa phải, phòng bệnh đốm nâu (tắc kè) và chong đèn xử lý ra hoa trái vụ.',
      en: 'Shallow-rooted cactus requiring light, frequent surface moisture, vigilant brown-spot prevention, and night-lighting schedules for off-season blooms.',
    },
    stages: {
      seedling: {
        durationDays: '1–6m',
        watering: {
          frequency: { vi: '3–4 ngày/lần', en: 'Every 3–4 days' },
          volume: { vi: '6–10 L/trụ', en: '6–10 L/post' },
          bestTime: { vi: '06:30 – 08:30 sáng', en: '06:30 – 08:30 AM' },
          methodNote: {
            vi: 'Không tưới quá đẫm gây thối gốc hom mới giâm.',
            en: 'Avoid soggy soil around freshly planted cuttings.',
          },
        },
        fertilizing: {
          npkRatio: '20-20-15 + Hữu cơ',
          organicPlan: {
            vi: 'Bón 5–8 kg phân chuồng hoai mục + Trichoderma quanh chân trụ.',
            en: 'Apply 5–8 kg composted manure + Trichoderma around each post.',
          },
          mineralPlan: {
            vi: '50–80g NPK 20-20-15/trụ pha tưới hoặc rải cách gốc 15 cm.',
            en: '50–80g NPK 20-20-15/post placed 15 cm from stem bases.',
          },
          interval: { vi: 'Mỗi 25–30 ngày', en: 'Every 25–30 days' },
        },
        tasks: [
          { id: 'drg-s-1', category: 'inspect', label: { vi: 'Buộc hom cành bám sát trụ xi măng, chọn 1–2 cành khỏe leo trụ', en: 'Tie healthy shoots to support post, keeping 1–2 main stems' } },
          { id: 'drg-s-2', category: 'water', label: { vi: 'Phủ rơm mỏng quanh chân trụ giữ ẩm rễ ăn nông', en: 'Mulch shallow roots lightly with straw' } },
        ],
      },
      vegetative: {
        durationDays: '7–14m',
        watering: {
          frequency: { vi: '3 ngày/lần mùa nắng', en: 'Every 3 days in dry season' },
          volume: { vi: '15–20 L/trụ', en: '15–20 L/post' },
          bestTime: { vi: '06:00 – 08:30 sáng', en: '06:00 – 08:30 AM' },
          methodNote: {
            vi: 'Rễ thanh long nằm ở lớp đất mặt 0–20 cm, ưu tiên tưới nhẹ nhiều lần hơn tưới ngập.',
            en: 'Roots sit in top 0–20 cm soil; prefer frequent light watering over flooding.',
          },
        },
        fertilizing: {
          npkRatio: '25-10-10 / 20-10-10',
          organicPlan: {
            vi: '10–15 kg phân bò hoai hoặc hữu cơ vi sinh/trụ mỗi 4 tháng.',
            en: '10–15 kg aged compost/post every 4 months.',
          },
          mineralPlan: {
            vi: '150–200g NPK 20-10-10/trụ kích cành mập khỏe.',
            en: '150–200g NPK 20-10-10/post for thick, vigorous cladodes.',
          },
          interval: { vi: 'Mỗi 20–25 ngày', en: 'Every 20–25 days' },
        },
        tasks: [
          { id: 'drg-v-1', category: 'inspect', label: { vi: 'Tỉa bỏ cành sâu bệnh, cành già khuất nắng tạo tán dù', en: 'Prune shaded or diseased cladodes to shape umbrella canopy' } },
          { id: 'drg-v-2', category: 'inspect', label: { vi: 'Kiểm tra vết nấm đốm nâu (mắt cua) trên cành non sau mưa', en: 'Scout young cladodes for brown spot lesions after rain' } },
        ],
      },
      flowering: {
        durationDays: '25–35d',
        watering: {
          frequency: { vi: '2–3 ngày/lần', en: 'Every 2–3 days' },
          volume: { vi: '20–25 L/trụ', en: '20–25 L/post' },
          bestTime: { vi: '06:00 – 08:00 sáng', en: '06:00 – 08:00 AM' },
          methodNote: {
            vi: 'Tăng ẩm nhẹ khi nụ hoa xuất hiện để nụ mập, tránh teo nụ.',
            en: 'Maintain even moisture once flower buds appear to prevent bud abortion.',
          },
        },
        fertilizing: {
          npkRatio: '10-30-20 + Bo',
          organicPlan: {
            vi: 'Tưới humic + dịch cá nhẹ hỗ trợ phân hóa nụ đồng đều.',
            en: 'Apply humic + light fish extract for uniform flower bud development.',
          },
          mineralPlan: {
            vi: '200–250g NPK giàu Lân-Kali (10-30-20)/trụ + phun Canxi-Bo.',
            en: '200–250g 10-30-20/post + foliar Calcium-Boron before bloom.',
          },
          interval: { vi: 'Mỗi 12–15 ngày', en: 'Every 12–15 days' },
        },
        tasks: [
          { id: 'drg-fl-1', category: 'inspect', label: { vi: 'Tỉa nụ chỉ chừa 1–2 nụ khỏe nhất trên mỗi cành', en: 'Thin buds to 1–2 strongest buds per cladode' } },
          { id: 'drg-fl-2', category: 'inspect', label: { vi: 'Vuốt tai nụ và thụ phấn bổ sung ban đêm (nếu ruột đỏ)', en: 'Hand-pollinate red-flesh blooms at night' } },
        ],
      },
      fruiting: {
        durationDays: '30–35d',
        watering: {
          frequency: { vi: '2 ngày/lần; giảm 5 ngày trước thu hoạch', en: 'Every 2 days; taper 5d pre-harvest' },
          volume: { vi: '25–30 L/trụ', en: '25–30 L/post' },
          bestTime: { vi: '06:00 – 08:00 sáng', en: '06:00 – 08:00 AM' },
          methodNote: {
            vi: 'Giảm nước trước hái giúp tăng độ ngọt (Brix) và hạn chế nứt trái.',
            en: 'Tapering water before harvest raises Brix sweetness and prevents splitting.',
          },
        },
        fertilizing: {
          npkRatio: '15-5-25 + Kali trắng',
          organicPlan: {
            vi: 'Bổ sung kali hữu cơ hoặc tro bếp sạch ủ hoai nhẹ quanh tán.',
            en: 'Supplement with organic potassium source for bright bract color.',
          },
          mineralPlan: {
            vi: '250g NPK 15-5-25/trụ lúc trái 10 ngày và 20 ngày sau rút râu.',
            en: '250g NPK 15-5-25/post at day 10 and day 20 post-petal removal.',
          },
          interval: { vi: 'Mỗi 10–12 ngày', en: 'Every 10–12 days' },
        },
        tasks: [
          { id: 'drg-fr-1', category: 'inspect', label: { vi: 'Rút râu hoa sau đậu trái 3–4 ngày để tránh thối đầu trái', en: 'Remove dried flower petals 3–4 days post-set to prevent tip rot' } },
          { id: 'drg-fr-2', category: 'fertilizer', label: { vi: 'Bón thúc Kali đợt 2 ở ngày 20 để trái lên màu đỏ đẹp', en: 'Apply second high-K dose at day 20 for vivid fruit color' } },
        ],
      },
    },
  },
};
