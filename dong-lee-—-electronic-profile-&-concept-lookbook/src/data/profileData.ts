export type ConceptCategory =
  | 'all'
  | 'portrait'
  | 'commercial'
  | 'event'
  | 'education';

export interface ConceptTreatment {
  id: string;
  index: string;
  title: string;
  category: Exclude<ConceptCategory, 'all'>;
  categoryLabel: string;
  subtitle: string;
  description: string;
  moodKeywords: string[];
  colorPalette: { name: string; hex: string }[];
  cameraSpec: {
    camera: string;
    lens: string;
    lighting: string;
    colorTemp: string;
    aspect: string;
  };
  deliverables: string[];
  shotNotes: string[];
  visualStyle:
    | 'tungsten-portrait'
    | 'cinema-widescreen'
    | 'monochrome-editorial'
    | 'brand-commercial'
    | 'documentary-event'
    | 'academy-workshop';
  featured?: boolean;
}

export interface UploadedGalleryItem {
  id: string;
  title: string;
  category: Exclude<ConceptCategory, 'all'>;
  conceptId?: string;
  imageUrl: string;
  caption: string;
  cameraExif?: string;
  sourceNote: string;
  createdAt: string;
  orientation?: 'landscape' | 'portrait';
}

export const PROFILE_INFO = {
  fullName: 'Dong Lee',
  studioName: 'DLee Concept Studio',
  rolePrimary: 'Đạo Diễn – Nhiếp Ảnh Nghệ Thuật',
  roleSecondary: 'Chuyên Gia Đào Tạo Truyền Thông Đa Phương Tiện',
  tagline: 'Kể chuyện bằng hình ảnh, lan tỏa giá trị bằng sáng tạo',
  closingQuote: 'Sáng tạo không giới hạn — Cùng bạn tạo nên những giá trị bền vững!',
  phone: '0392277018',
  phoneDisplay: '0392 277 018',
  email: 'ledong9801@gmail.com',
  location: 'Đà Nẵng, Việt Nam',
  portraitSrc: '/assets/cv/le_ngoc_dong_portrait.webp',
  bio: 'Tôi là một người đam mê truyền thông, người sáng tạo video và hình ảnh với 5 năm kinh nghiệm thực chiến trong lĩnh vực sản xuất hình ảnh, video và truyền thông đa phương tiện. Với tư duy sáng tạo, khả năng kể chuyện bằng hình ảnh từ quay phim, dựng phim đến xây dựng nội dung thương hiệu và đào tạo kỹ năng truyền thông cho cộng đồng, mục tiêu của tôi là kiến tạo những sản phẩm giàu giá trị và truyền cảm hứng cho thế hệ trẻ.',
  careerGoal:
    'Trở thành đạo diễn chuyên nghiệp, Quản lý và Chuyên gia đào tạo trong lĩnh vực truyền thông đa phương tiện. Không ngừng học hỏi, sáng tạo và đóng góp giá trị cho ngành công nghiệp sáng tạo Việt Nam.',
};

export const HERO_METRICS = [
  { value: '05+', label: 'Năm kinh nghiệm', detail: 'Quay phim, chụp ảnh & hậu kỳ' },
  { value: '2019–Nay', label: 'Điều hành & Đạo diễn', detail: 'DLee Concept Studio · Đà Nẵng' },
  { value: '04', label: 'Trụ cột chuyên môn', detail: 'Concept · Quay · Chụp · Hậu kỳ' },
  { value: 'Đà Nẵng', label: 'Trung tâm sản xuất', detail: 'Nhận dự án & đào tạo toàn quốc' },
];

export const EXPERIENCE_LIST = [
  {
    period: '2019 – Hiện tại',
    role: 'Quản lý / Co-founder',
    organization: 'DLee Concept Studio',
    summary:
      'Xây dựng định hướng nghệ thuật, phát triển các bộ concept chụp ảnh – quay phim cá nhân hóa và thương hiệu.',
  },
  {
    period: '2019 – Hiện tại',
    role: 'Quản lý dự án truyền thông',
    organization: 'Dự án Truyền thông Độc lập',
    summary:
      'Điều phối sản xuất đa kênh, kết nối giải pháp media từ tiền kỳ kịch bản đến hậu kỳ phát hành.',
  },
];

export const CORE_RESPONSIBILITIES = [
  'Chỉ đạo sản xuất, xây dựng concept phim, video, hình ảnh.',
  'Điều phối ekip, quản lý tiến độ và chất lượng sản phẩm.',
  'Trực tiếp quay phim, chụp ảnh và dựng hậu kỳ.',
  'Tư vấn giải pháp truyền thông cho khách hàng.',
];

export const CORE_SKILLS = [
  {
    index: '01',
    title: 'Chụp ảnh đa thể loại',
    description:
      'Chân dung nghệ thuật, lookbook thời trang, ảnh thương hiệu doanh nghiệp và phóng sự sự kiện với kiểm soát ánh sáng studio lẫn ngoại cảnh.',
  },
  {
    index: '02',
    title: 'Quay & sản xuất video',
    description:
      'Vận hành hệ thống máy quay cinema & Sony Alpha, thiết kế chuyển động máy, bố cục khung hình và chỉ đạo diễn xuất tại phim trường.',
  },
  {
    index: '03',
    title: 'Hậu kỳ & edit video',
    description:
      'Dựng nhịp phim kể chuyện, chỉnh màu điện ảnh (color grading), retouch da tự nhiên và tối ưu định dạng phát hành đa nền tảng.',
  },
  {
    index: '04',
    title: 'Sáng tạo đổi mới concept',
    description:
      'Nghiên cứu insight khách hàng để viết treatment, moodboard ánh sáng, trang phục và bối cảnh riêng biệt không trùng lặp.',
  },
];

export const SOFTWARE_STACK = [
  {
    code: 'Lr',
    name: 'Adobe Lightroom',
    role: 'Color Grading & Quản lý RAW',
    accent: '#31A8FF',
  },
  {
    code: 'Pr',
    name: 'Adobe Premiere Pro',
    role: 'Dựng phim & Xử lý nhịp cắt',
    accent: '#9999FF',
  },
  {
    code: 'Ps',
    name: 'Adobe Photoshop',
    role: 'Retouch chuyên sâu & Composite',
    accent: '#31A8FF',
  },
  {
    code: 'Cc',
    name: 'CapCut Pro',
    role: 'Short-form Viral & Social Reels',
    accent: '#E5A93C',
  },
];

export const EQUIPMENT_AND_PROCESS = [
  'Máy ảnh kỹ thuật số Sony Alpha & hệ thống ống kính chuyên dụng đa tiêu cự',
  'Đèn flash studio, LED liên tục và thiết bị tản sáng hỗ trợ quay chụp',
  'Quy trình sản xuất hình ảnh & video chuẩn 3 bước: Tiền kỳ — Sản xuất — Hậu kỳ',
  'Bảo quản thiết bị nghiêm ngặt, lập kế hoạch và kiểm soát tiến độ đúng cam kết',
];

export const HIGHLIGHT_STRENGTHS = [
  '5 năm kinh nghiệm thực chiến trong lĩnh vực quay phim, chụp ảnh và hậu kỳ',
  'Tư duy thẩm mỹ sắc nét, sáng tạo và khả năng kể chuyện bằng hình ảnh',
  'Làm việc chuyên nghiệp, đúng tiến độ và tinh thần trách nhiệm cao',
  'Khả năng điều phối làm việc nhóm lẫn tác chiến độc lập linh hoạt',
];

export interface PartnerItem {
  id: string;
  name: string;
  sector: string;
  collaboration: string;
  logoSrc: string;
  surfaceBg: string;
  fitMode?: 'contain' | 'cover';
}

export const PARTNERS_LIST: PartnerItem[] = [
  {
    id: 'partner-vtv8',
    name: 'VTV8 — Truyền Hình Quốc Gia',
    sector: 'Truyền thông & Phát sóng',
    collaboration: 'Phối hợp ghi hình phóng sự, chương trình chuyên đề và sản xuất nội dung truyền thông khu vực Miền Trung – Tây Nguyên.',
    logoSrc: '/assets/aistudio/image_69a3150f.webp',
    surfaceBg: '#FFFFFF',
    fitMode: 'contain',
  },
  {
    id: 'partner-sunworld',
    name: 'Sun World Ba Na Hills',
    sector: 'Du lịch & Giải trí Biểu tượng',
    collaboration: 'Thực hiện tư liệu hình ảnh điểm đến, lễ hội theo mùa và ghi hình trải nghiệm không gian kiến trúc tại Đà Nẵng.',
    logoSrc: '/assets/aistudio/image_da85627f.webp',
    surfaceBg: '#FFFFFF',
    fitMode: 'contain',
  },
  {
    id: 'partner-mlandmark',
    name: 'M Landmark Residences Da Nang',
    sector: 'Bất động sản & Kiến trúc Cao cấp',
    collaboration: 'Sản xuất hình ảnh kiến trúc, nội thất căn hộ mẫu và video định vị phong cách sống thượng lưu bên sông Hàn.',
    logoSrc: '/assets/aistudio/image_f4b8d9f4.webp',
    surfaceBg: '#F7F3EA',
    fitMode: 'cover',
  },
  {
    id: 'partner-vietlegend',
    name: 'Viet Legend',
    sector: 'Sự kiện & Kết nối Cộng đồng',
    collaboration: 'Đồng hành ghi hình sự kiện, recap truyền thông đa nền tảng và lưu giữ khoảnh khắc các chương trình tập thể.',
    logoSrc: '/assets/aistudio/image_9d194b44.webp',
    surfaceBg: '#FFFFFF',
    fitMode: 'contain',
  },
];

export const CONCEPT_CATEGORIES: { id: ConceptCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả Concept' },
  { id: 'portrait', label: 'Chân dung & Thời trang' },
  { id: 'commercial', label: 'Thương hiệu & TVC' },
  { id: 'event', label: 'Sự kiện & Phóng sự' },
  { id: 'education', label: 'Đào tạo & Workshop' },
];

export const CONCEPT_TREATMENTS: ConceptTreatment[] = [
  {
    id: 'concept-chu-sa-co-tu',
    index: '01',
    title: 'Chu Sa Cổ Tự — Sắc Đỏ Cổ Phục & Voan Lam',
    category: 'portrait',
    categoryLabel: 'Chân dung & Thời trang',
    subtitle: 'Cổ phục đỏ vân kiên · Kiến trúc nhà gỗ & khảm sành · Tương phản lụa lam điện ảnh',
    description:
      'Bộ ảnh nghệ thuật kết hợp trang phục cổ phục sắc đỏ chu sa vân kiên cùng không gian nhà gỗ cổ mái ngói, chum sành và cầu khảm sành sứ truyền thống. Điểm nhấn thị giác đến từ góc máy phản chiếu mặt nước trong lòng chum, dải voan xanh lam bay trong gió và tương phản ánh sáng – bóng đổ đậm chất điện ảnh.',
    moodKeywords: [
      'Cổ phục nghệ thuật',
      'Tương phản Chu Sa & Lam',
      'Phản chiếu mặt nước',
      'Kiến trúc di sản',
    ],
    colorPalette: [
      { name: 'Chu Sa Đỏ', hex: '#B81D24' },
      { name: 'Voan Lam', hex: '#24599A' },
      { name: 'Gỗ Cổ Trầm', hex: '#261B16' },
      { name: 'Ô Giấy Nâu', hex: '#C96D3B' },
    ],
    cameraSpec: {
      camera: 'Sony Alpha Full-Frame',
      lens: '24–70mm GM & 85mm f/1.4',
      lighting: 'Nắng tự nhiên kết hợp hắt sáng & ngược sáng xuyên lọng giấy',
      colorTemp: '5200K · Tương phản Chu Sa / Lam',
      aspect: '3:2 & 2:3 Editorial Gallery (8 khung hình)',
    },
    deliverables: [
      '25–40 ảnh chỉnh màu nghệ thuật độ phân giải cao',
      'Tư vấn trang phục cổ phục, phụ kiện ô giấy dầu & dải lụa voan',
      'Thiết kế góc máy sáng tạo: phản chiếu chum nước, khung tiền cảnh khảm sành',
    ],
    shotNotes: [
      'Khung hình phản chiếu đối xứng từ miệng chum sành hướng lên bầu trời xanh',
      'Tiền cảnh rồng khảm sành sứ tạo chiều sâu lớp ảnh nhiều tầng',
      'Dải voan xanh lam phủ lọng giấy tạo lớp màu tương phản mềm mại',
      'Góc cao bên chum nước thả cánh hoa với ánh sáng chiaroscuro',
    ],
    visualStyle: 'tungsten-portrait',
    featured: true,
  },
  {
    id: 'concept-thanh-ngoc-co-mieu',
    index: '02',
    title: 'Thanh Ngọc Cổ Miếu — Sườn Xám Rêu Đồng & Vòm Trăng',
    category: 'portrait',
    categoryLabel: 'Chân dung & Thời trang',
    subtitle: 'Sườn xám gấm rêu thêu hoa đồng · Kiến trúc miếu cổ ngói xanh · Bố cục đối xứng & vòm nguyệt môn',
    description:
      'Bộ ảnh chân dung nghệ thuật trong không gian miếu cổ mái ngói xanh và cột rồng đá chạm khắc. Trang phục sườn xám gấm xanh rêu thêu chỉ đồng kết hợp quạt ren đen, ô giấy dầu tua đỏ và trâm ngọc được khai thác qua bố cục đối xứng trung tâm, khung vòm nguyệt môn và ánh sáng tự nhiên dịu nhẹ.',
    moodKeywords: [
      'Sườn xám gấm rêu',
      'Bố cục đối xứng',
      'Khung vòm Nguyệt Môn',
      'Kiến trúc Long Phụng',
    ],
    colorPalette: [
      { name: 'Rêu Gấm', hex: '#475C53' },
      { name: 'Hoa Văn Đồng', hex: '#8C5630' },
      { name: 'Đá Cổ Xám', hex: '#7A827E' },
      { name: 'Ngói Lục Bảo', hex: '#1D4A3E' },
    ],
    cameraSpec: {
      camera: 'Sony Alpha Full-Frame',
      lens: '24mm Wide Architecture & 85mm f/1.4 Portrait',
      lighting: 'Ánh sáng tự nhiên khuếch tán & nắng xiên tạo khối',
      colorTemp: '5400K · Tông Rêu Trầm / Đá Cổ',
      aspect: '2:3 & 3:4 Editorial Monograph (7 khung hình)',
    },
    deliverables: [
      '25–35 ảnh chân dung & kiến trúc chỉnh màu tông rêu – đá cổ',
      'Tư vấn trang phục sườn xám, trâm cài tóc & phụ kiện quạt ren, ô giấy',
      'Thiết kế bố cục đa dạng: đối xứng toàn cảnh, cửa vòm trăng và cận cảnh chân dung',
    ],
    shotNotes: [
      'Góc rộng đối xứng trục chính trước mái ngói xanh và cặp cột rồng đá',
      'Đóng khung qua cửa vòm nguyệt môn kết hợp ô giấy dầu tạo chiều sâu',
      'Khung dọc dưới trần họa tiết Long Phụng và đèn lồng đỏ trung tâm',
      'Cận cảnh bắt sáng ven tóc với trâm ngọc và quạt ren đen',
    ],
    visualStyle: 'tungsten-portrait',
    featured: true,
  },
  {
    id: 'concept-lam-cham-truc-vien',
    index: '03',
    title: 'Lam Chàm Trúc Viên — Tường Trình & Hoa Chuối Rừng',
    category: 'portrait',
    categoryLabel: 'Chân dung & Thời trang',
    subtitle: 'Áo lụa lam ngọc & chàm đen · Tường trình mái ngói âm dương · Nắng xiên kẽ trúc & hoa chuối rừng',
    description:
      'Bộ ảnh mang sắc thái di sản bản địa trong không gian nhà cổ tường trình đất, mái ngói âm dương, hàng chum sành và rặng trúc xanh. Trang phục lụa lam ngọc phối chàm đen kết hợp kiềng bạc, trâm cài bạc và nhành hoa chuối rừng đỏ cam tạo điểm nhấn thị giác trầm mặc dưới ánh nắng chiều loang qua kẽ lá.',
    moodKeywords: [
      'Lam ngọc & Chàm đen',
      'Nắng xiên kẽ trúc',
      'Tường trình ngói âm dương',
      'Phụ kiện bạc & Hoa chuối rừng',
    ],
    colorPalette: [
      { name: 'Xanh Lam Ngọc', hex: '#2B6D82' },
      { name: 'Chàm Đen', hex: '#171B1E' },
      { name: 'Tường Đất Ấm', hex: '#8C6F56' },
      { name: 'Hoa Chuối Đỏ', hex: '#D8482B' },
    ],
    cameraSpec: {
      camera: 'Sony Alpha Full-Frame',
      lens: '35mm f/1.4 & 85mm f/1.4 GM',
      lighting: 'Nắng chiều tự nhiên xuyên tán trúc (Dappled Sunlight)',
      colorTemp: '4800K · Tông Đất Trầm & Lam Chàm',
      aspect: '3:2 Centerpiece & 2:3 Editorial (8 khung hình)',
    },
    deliverables: [
      '30–45 ảnh chân dung & bối cảnh chỉnh màu điện ảnh tông trầm ấm',
      'Tư vấn phối trang phục lụa lam chàm, trang sức bạc và đạo cụ hoa tự nhiên',
      'Khai thác đa góc máy: tiền cảnh cành trúc mờ, khung cửa gỗ và toàn cảnh chum sành',
    ],
    shotNotes: [
      'Khung ngang trung tâm ngồi giữa hàng chum sành dưới hai đèn lồng giấy vàng',
      'Bóng lá trúc đổ loang tự nhiên trên mảng tường trình đất',
      'Tiền cảnh lá trúc / cành hoa mờ tạo chiều sâu điện ảnh nhiều lớp',
      'Dáng đứng bên cột gỗ hiên nhà và cầu gỗ với trang sức bạc nổi bật',
    ],
    visualStyle: 'tungsten-portrait',
    featured: true,
  },
  {
    id: 'concept-thanh-tinh-vo-mieu',
    index: '04',
    title: 'Thanh Tĩnh Võ Miếu — Gấm Lam & Voan Ngọc',
    category: 'portrait',
    categoryLabel: 'Chân dung & Thời trang',
    subtitle: 'Corset gấm hoa lam · Lụa voan xanh cobalt tung bay · Không gian cổ miếu & ô họa tiết đính hạt',
    description:
      'Bộ ảnh thời trang nghệ thuật thực hiện tại không gian Võ Miếu cổ kính, kết hợp phom đầm cúp ngực gấm hoa xanh ngọc cùng dải lụa voan cobalt tung bay và ô giấy họa tiết thanh lam đính hạt tua đỏ. Ánh nắng chiều xuyên tán cây, những tia sáng ngược chiều và câu đối đỏ trước cổng miếu tạo nên bầu không khí vừa uy nghi vừa bay bổng.',
    moodKeywords: [
      'Gấm Lam & Voan Cobalt',
      'Nắng xuyên cổ miếu',
      'Ô họa tiết đính hạt',
      'Chuyển động lụa bay',
    ],
    colorPalette: [
      { name: 'Voan Cobalt', hex: '#1462E6' },
      { name: 'Gấm Lam Ngọc', hex: '#0D506E' },
      { name: 'Tường Miếu Trầm', hex: '#3A2E28' },
      { name: 'Tua Đỏ Hỷ', hex: '#D82E26' },
    ],
    cameraSpec: {
      camera: 'Sony Alpha Full-Frame',
      lens: '24–70mm GM & 85mm f/1.4',
      lighting: 'Nắng xiên giờ vàng & ngược sáng xuyên tán cổ thụ',
      colorTemp: '5300K · Tương phản Cobalt & Đá Cổ',
      aspect: '3:2 Centerpiece & 2:3 Editorial (8 khung hình)',
    },
    deliverables: [
      '30–45 ảnh chỉnh màu nghệ thuật sắc cobalt & đá cổ',
      'Tư vấn trang phục đầm gấm phối lụa bay và phụ kiện ô họa tiết',
      'Khai thác đa góc máy: toàn cảnh tà voan bay, cổng đá chạm khắc và cận chân dung',
    ],
    shotNotes: [
      'Khung ngang toàn cảnh sân Võ Miếu với tà lụa cobalt tung dài dẫn mắt về chủ thể',
      'Đóng khung đối xứng giữa hai dải câu đối đỏ và bức họa mái cửa cổ',
      'Ngược sáng tự nhiên xuyên tán lá tạo tia nắng halo sau tà voan',
      'Cận cảnh mỹ nhân với ô thanh lam đính pha lê và chi tiết hoa văn gấm',
    ],
    visualStyle: 'tungsten-portrait',
    featured: true,
  },
  {
    id: 'concept-bach-ngoc-hy-le',
    index: '05',
    title: 'Bạch Ngọc Hỷ Lễ — Áo Dài Trắng & Phấn Hồng',
    category: 'event',
    categoryLabel: 'Sự kiện & Phóng sự',
    subtitle: 'Phóng sự Lễ Ăn Hỏi · Áo dài trắng tà bay & đội hình hồng phấn · Dàn trang Save the Date',
    description:
      'Bộ phóng sự Lễ Ăn Hỏi mang sắc thái trong trẻo và ấm áp: cô dâu – chú rể diện áo dài trắng thêu hoa sen cùng đội hình phù dâu, phù rể áo dài hồng phấn đồng bộ dưới cổng hoa và rạp lụa monogram TĐ. Kết hợp giữa khoảnh khắc cảm xúc tự nhiên ngoài sân lễ và các bản dàn trang tạp chí Save the Date nhiều tầng khung hình.',
    moodKeywords: [
      'Phóng sự Lễ Ăn Hỏi',
      'Áo dài Bạch Ngọc & Hồng Phấn',
      'Save the Date Editorial',
      'Đội hình bưng quả rạng rỡ',
    ],
    colorPalette: [
      { name: 'Bạch Ngọc', hex: '#F7F5F2' },
      { name: 'Hồng Phấn', hex: '#F0C7CC' },
      { name: 'Hỷ Đỏ Lì Xì', hex: '#D63842' },
      { name: 'Xanh Sân Vườn', hex: '#34473A' },
    ],
    cameraSpec: {
      camera: 'Sony Alpha Full-Frame',
      lens: '35mm f/1.4 & 85mm f/1.4 GM',
      lighting: 'Nắng tự nhiên sân lễ kết hợp hắt sáng & ánh sáng rạp tiệc dịu',
      colorTemp: '5400K · Trong trẻo Bạch Ngọc & Hồng Phấn',
      aspect: '3:2 & 2:3 Editorial Spread (8 khung hình)',
    },
    deliverables: [
      'Trọn bộ ảnh phóng sự Lễ Ăn Hỏi & ảnh đội hình chỉnh màu trong sáng',
      'Bộ ảnh dàn trang tạp chí & Save the Date sẵn sàng chia sẻ mạng xã hội',
      'Bắt trọn chi tiết trang phục áo dài trắng, nhẫn cưới & khoảnh khắc gia tiên',
    ],
    shotNotes: [
      'Toàn cảnh cặp đôi nâng tay bước qua cổng hoa cưới rực rỡ giữa hai hàng chúc mừng',
      'Đội hình cô dâu áo dài trắng nổi bật giữa sắc hồng phấn và bao lì xì đỏ',
      'Cận cảnh góc nghiêng ánh mắt, mấn trắng đính hoa và chi tiết nail ngọc trai – nhẫn cưới',
      'Bản dàn trang đa khung kết hợp bối cảnh mái ngói gia tiên và trích dẫn Save the Date',
    ],
    visualStyle: 'documentary-event',
    featured: true,
  },
  {
    id: 'concept-tungsten-noir',
    index: '06',
    title: 'Tungsten Chiaroscuro Portrait',
    category: 'portrait',
    categoryLabel: 'Chân dung & Thời trang',
    subtitle: 'Ánh sáng tương phản ấm · Khắc họa khí chất & thần thái cá nhân',
    description:
      'Concept chân dung studio sử dụng nguồn key light tungsten 3200K kết hợp rim light tách nền sắc nét. Phù hợp cho nghệ sĩ, nhà sáng lập, hồ sơ cá nhân cao cấp và bộ ảnh lookbook tối giản.',
    moodKeywords: ['Low-key Studio', 'Tương phản khối', 'Tông hổ phách', 'Thần thái tối giản'],
    colorPalette: [
      { name: 'Obsidian', hex: '#0B0B0E' },
      { name: 'Warm Clay', hex: '#5C4433' },
      { name: 'Tungsten', hex: '#E5A93C' },
      { name: 'Ivory Skin', hex: '#EDE3D5' },
    ],
    cameraSpec: {
      camera: 'Sony Alpha 7 Series',
      lens: '85mm f/1.4 GM / 50mm f/1.2',
      lighting: '1 Key Softbox Grid + 1 Rim Hair Light',
      colorTemp: '3200K – 4000K',
      aspect: '4:5 & 3:4 Editorial',
    },
    deliverables: [
      '20–35 ảnh retouch màu điện ảnh độ phân giải cao',
      '1 video Behind-the-Scenes dọc (9:16) cho Reels/TikTok',
      'Tư vấn trang phục, pose dáng và bảng màu trước buổi chụp',
    ],
    shotNotes: [
      'Cận cảnh bắt ánh mắt với catchlight đơn tinh tế',
      'Trung cảnh cắt khung ngang vai tôn cấu trúc trang phục đen/trung tính',
      'Góc nghiêng 45 độ tận dụng bóng đổ tạo chiều sâu điện ảnh',
    ],
    visualStyle: 'tungsten-portrait',
    featured: true,
  },
  {
    id: 'concept-cinema-brand',
    index: '07',
    title: 'Brand Story & TVC Điện Ảnh',
    category: 'commercial',
    categoryLabel: 'Thương hiệu & TVC',
    subtitle: 'Phim giới thiệu doanh nghiệp & sản phẩm theo cấu trúc kể chuyện',
    description:
      'Xây dựng kịch bản phim thương hiệu chuyển tải giá trị cốt lõi thay vì quảng cáo thuần túy. Kết hợp góc máy cinema rig mượt mà, âm thanh thiết kế riêng và nhịp dựng giữ chân người xem.',
    moodKeywords: ['Anamorphic 2.39:1', 'Kể chuyện thương hiệu', 'Color Grading Điện ảnh'],
    colorPalette: [
      { name: 'Deep Slate', hex: '#141920' },
      { name: 'Teal Shadow', hex: '#28454E' },
      { name: 'Amber Highlight', hex: '#D99B38' },
      { name: 'Warm Sand', hex: '#D6CBB8' },
    ],
    cameraSpec: {
      camera: 'Cinema Rig 4K 10-bit 4:2:2',
      lens: '24–70mm GM II + Cine Prime 35mm',
      lighting: 'LED Bi-Color + Haze tạo chiều sâu tia sáng',
      colorTemp: '4300K – 5600K',
      aspect: '16:9 & 2.39:1 Cinema',
    },
    deliverables: [
      '1 Phim thương hiệu chính (90s – 180s) chuẩn 4K',
      '3 phiên bản cắt ngắn (15s – 30s) tối ưu chạy quảng cáo',
      'Trọn bộ ảnh stills hậu trường & key visual chiến dịch',
    ],
    shotNotes: [
      'Cú máy dolly đẩy chậm giới thiệu không gian & con người',
      'Cận cảnh chi tiết sản phẩm / tay nghề thủ công',
      'Phỏng vấn nhân vật chủ chốt kết hợp B-roll nhịp cảm xúc',
    ],
    visualStyle: 'cinema-widescreen',
    featured: true,
  },
  {
    id: 'concept-monochrome-soul',
    index: '08',
    title: 'Monochrome Fine-Art Monograph',
    category: 'portrait',
    categoryLabel: 'Chân dung & Thời trang',
    subtitle: 'Đơn sắc vượt thời gian · Tôn vinh đường nét và cảm xúc thuần khiết',
    description:
      'Loại bỏ yếu tố gây nhiễu của màu sắc để tập trung hoàn toàn vào ánh sáng, kết cấu bề mặt và biểu cảm nhân vật. Thích hợp cho ấn phẩm triển lãm, chân dung nghệ sĩ và lookbook tối giản.',
    moodKeywords: ['Black & White', 'Film Grain 35mm', 'Fine Art', 'Cảm xúc tĩnh'],
    colorPalette: [
      { name: 'Pure Ink', hex: '#080808' },
      { name: 'Graphite', hex: '#3A3A3D' },
      { name: 'Silver Halide', hex: '#9A9A9F' },
      { name: 'Paper White', hex: '#EFECE6' },
    ],
    cameraSpec: {
      camera: 'Sony Alpha Full-Frame',
      lens: '50mm f/1.2 / 35mm f/1.4',
      lighting: 'Ánh sáng cửa sổ tự nhiên hoặc Flash tán lớn',
      colorTemp: 'Monochrome Silver Curve',
      aspect: '3:4 & 1:1 Monograph',
    },
    deliverables: [
      '25 ảnh Fine-Art đen trắng xử lý hạt film tinh tế',
      'File in ấn chất lượng triển lãm & bản chia sẻ mạng xã hội',
    ],
    shotNotes: [
      'Tương phản vùng tối sâu (rich blacks) giữ chi tiết vùng sáng',
      'Chuyển động tự nhiên giữa các khung hình liên hoàn',
    ],
    visualStyle: 'monochrome-editorial',
  },
  {
    id: 'concept-product-lifestyle',
    index: '09',
    title: 'Lifestyle & Commercial Lookbook',
    category: 'commercial',
    categoryLabel: 'Thương hiệu & TVC',
    subtitle: 'Hình ảnh ứng dụng đời thực · Thúc đẩy chuyển đổi thương mại',
    description:
      'Kết hợp giữa tính thẩm mỹ editorial và mục tiêu bán hàng của thương hiệu F&B, thời trang, không gian kiến trúc hoặc dịch vụ cao cấp tại Đà Nẵng & miền Trung.',
    moodKeywords: ['Ánh sáng tự nhiên', 'Lifestyle thực tế', 'Đồng bộ nhận diện'],
    colorPalette: [
      { name: 'Espresso', hex: '#261C17' },
      { name: 'Terracotta Sand', hex: '#9A6B4C' },
      { name: 'Sunlit Gold', hex: '#E4B254' },
      { name: 'Linen', hex: '#EDE7DE' },
    ],
    cameraSpec: {
      camera: 'Sony Alpha 7 + Gimbal',
      lens: '35mm f/1.4 + 90mm Macro',
      lighting: 'Natural Daylight + Reflector / Continuous LED',
      colorTemp: '5200K – 5600K',
      aspect: '4:5 & 9:16 Social',
    },
    deliverables: [
      '40–60 ảnh sản phẩm & bối cảnh sử dụng',
      '5 video ngắn định dạng dọc sẵn sàng đăng tải chiến dịch',
    ],
    shotNotes: [
      'Macro chi tiết chất liệu sản phẩm dưới ánh sáng xiên',
      'Khung hình tương tác tự nhiên giữa người mẫu và sản phẩm',
    ],
    visualStyle: 'brand-commercial',
  },
  {
    id: 'concept-event-documentary',
    index: '10',
    title: 'Event Recap & Phóng Sự Sân Khấu',
    category: 'event',
    categoryLabel: 'Sự kiện & Phóng sự',
    subtitle: 'Bắt trọn khoảnh khắc cao trào · Dựng recap nhanh trong 24–48h',
    description:
      'Ekip điều phối linh hoạt cho hội thảo, khai trương, lễ ra mắt và sự kiện nghệ thuật. Đảm bảo vừa có ảnh trả nóng cho truyền thông ngay trong đêm vừa có video highlight giàu năng lượng.',
    moodKeywords: ['Bắt khoảnh khắc', 'Trả ảnh nhanh', 'Sound Design sống động'],
    colorPalette: [
      { name: 'Stage Dark', hex: '#0D0E14' },
      { name: 'Indigo Beam', hex: '#2E3B59' },
      { name: 'Spotlight Gold', hex: '#E5A93C' },
      { name: 'Crisp White', hex: '#F4F4F6' },
    ],
    cameraSpec: {
      camera: 'Dual-Cam Setup (Photo + Gimbal Video)',
      lens: '24–70mm f/2.8 & 70–200mm f/2.8',
      lighting: 'On-camera Fill Flash + Stage Ambient',
      colorTemp: 'Dynamic WB',
      aspect: '16:9 Recap & 3:2 Photo',
    },
    deliverables: [
      '15 ảnh highlight giao ngay trong 2 giờ sau sự kiện',
      'Toàn bộ album ảnh chọn lọc & chỉnh màu trong 24 giờ',
      '1 Video Event Recap (60s–90s) nhịp điệu cao',
    ],
    shotNotes: [
      'Góc rộng bao quát quy mô sân khấu và khán giả',
      'Bắt trọn biểu cảm diễn giả, khách mời VIP và khoảnh khắc keynote',
    ],
    visualStyle: 'documentary-event',
  },
  {
    id: 'concept-academy-workshop',
    index: '11',
    title: 'Đào Tạo & Thực Chiến Truyền Thông',
    category: 'education',
    categoryLabel: 'Đào tạo & Workshop',
    subtitle: 'Chuyển giao kỹ năng quay chụp, dựng phim & tư duy concept cho doanh nghiệp/cá nhân',
    description:
      'Chương trình đào tạo thực hành trực tiếp do Dong Lee thiết kế: từ làm chủ máy ảnh, ánh sáng cơ bản, quay dựng bằng Premiere/CapCut đến xây dựng nội dung thương hiệu.',
    moodKeywords: ['Thực chiến 80%', 'Cầm tay chỉ việc', 'Đào tạo Doanh nghiệp & Cộng đồng'],
    colorPalette: [
      { name: 'Studio Slate', hex: '#16181D' },
      { name: 'Warm Charcoal', hex: '#2D3038' },
      { name: 'Mentor Amber', hex: '#E5A93C' },
      { name: 'Chalk White', hex: '#F3F2EE' },
    ],
    cameraSpec: {
      camera: 'Thực hành đa thiết bị (Camera & Smartphone)',
      lens: 'Bộ tiêu cự chuẩn 24mm / 50mm / 85mm',
      lighting: 'Setup ánh sáng 1-đèn & 3-đèn thực tế',
      colorTemp: 'Thực hành Preset Lr & LUT Pr',
      aspect: 'Workshop & 1-on-1 Mentoring',
    },
    deliverables: [
      'Giáo trình quy trình sản xuất hình ảnh & video độc quyền',
      'Thực hành quay chụp & dựng sản phẩm hoàn chỉnh ngay tại lớp',
      'Hỗ trợ cố vấn chuyên môn sau khóa học',
    ],
    shotNotes: [
      'Phân tích bố cục, tư duy kể chuyện và lựa chọn tiêu cự',
      'Quy trình hậu kỳ nhanh chuẩn màu trên Lightroom, Premiere & CapCut',
    ],
    visualStyle: 'academy-workshop',
  },
];

export const BUILT_IN_CONCEPT_PHOTOS: UploadedGalleryItem[] = [
  {
    id: 'chusa-frame-01',
    title: 'Gương Trời Lòng Chum',
    category: 'portrait',
    conceptId: 'concept-chu-sa-co-tu',
    imageUrl: '/assets/aistudio/image_e376d09b.webp',
    caption: 'Góc máy phản chiếu đối xứng qua mặt nước trong lòng chum sành hướng lên vòm trời xanh.',
    cameraExif: 'Sony A7 · 24mm f/4 · Phản chiếu tự nhiên',
    sourceNote: 'Chu Sa Cổ Tự',
    createdAt: '2026-12-16',
  },
  {
    id: 'chusa-frame-02',
    title: 'Chu Sa Bên Chum Sành & Mái Ngói',
    category: 'portrait',
    conceptId: 'concept-chu-sa-co-tu',
    imageUrl: '/assets/aistudio/image_9e41f6b1.webp',
    caption: 'Sắc đỏ cổ phục vân kiên nổi bật bên chum gốm cổ và nếp nhà gỗ truyền thống.',
    cameraExif: 'Sony A7 · 35mm f/2.8 · Daylight',
    sourceNote: 'Chu Sa Cổ Tự',
    createdAt: '2026-12-16',
  },
  {
    id: 'chusa-frame-03',
    title: 'Ánh Nhìn Qua Khung Rồng Khảm Sành',
    category: 'portrait',
    conceptId: 'concept-chu-sa-co-tu',
    imageUrl: '/assets/aistudio/image_67719db5.webp',
    caption: 'Bố cục đóng khung tiền cảnh chi tiết rồng khảm sành sứ tạo chiều sâu đa lớp.',
    cameraExif: 'Sony A7 · 85mm f/2.0 · Layer Framing',
    sourceNote: 'Chu Sa Cổ Tự',
    createdAt: '2026-12-16',
  },
  {
    id: 'chusa-frame-04',
    title: 'Dưới Tán Lọng Phủ Voan Lam',
    category: 'portrait',
    conceptId: 'concept-chu-sa-co-tu',
    imageUrl: '/assets/aistudio/image_b1de0f66.webp',
    caption: 'Tương phản thị giác giữa cổ phục đỏ chu sa và lớp voan xanh lam phủ trên ô giấy dầu.',
    cameraExif: 'Sony A7 · 50mm f/1.8 · Natural Fill',
    sourceNote: 'Chu Sa Cổ Tự',
    createdAt: '2026-12-16',
  },
  {
    id: 'chusa-frame-05',
    title: 'Dải Lụa Lam Trước Hiên Nhà Cổ',
    category: 'portrait',
    conceptId: 'concept-chu-sa-co-tu',
    imageUrl: '/assets/aistudio/image_a1de071f.webp',
    caption: 'Chuyển động của dải voan xanh lam vắt ngang sân vườn tạo nhịp điệu cho khung hình toàn cảnh.',
    cameraExif: 'Sony A7 · 35mm f/2.2 · Motion Silk',
    sourceNote: 'Chu Sa Cổ Tự',
    createdAt: '2026-12-16',
  },
  {
    id: 'chusa-frame-06',
    title: 'Nhịp Cầu Khảm Sứ Cổ',
    category: 'portrait',
    conceptId: 'concept-chu-sa-co-tu',
    imageUrl: '/assets/aistudio/image_b7266034.webp',
    caption: 'Góc máy thấp men theo lan can khảm sành sứ dẫn ánh nhìn về chủ thể.',
    cameraExif: 'Sony A7 · 35mm f/2.8 · Low Angle',
    sourceNote: 'Chu Sa Cổ Tự',
    createdAt: '2026-12-16',
  },
  {
    id: 'chusa-frame-07',
    title: 'Bóng Hiền Dưới Hiên Trầm',
    category: 'portrait',
    conceptId: 'concept-chu-sa-co-tu',
    imageUrl: '/assets/aistudio/image_2fd5e0dc.webp',
    caption: 'Ánh sáng xuyên tán lọng giấy trong không gian nhà gỗ tối màu, tôn chiều sâu lớp voan lam.',
    cameraExif: 'Sony A7 · 50mm f/1.4 · Backlit Parasol',
    sourceNote: 'Chu Sa Cổ Tự',
    createdAt: '2026-12-16',
  },
  {
    id: 'chusa-frame-08',
    title: 'Cánh Hoa Nơi Đáy Nước',
    category: 'portrait',
    conceptId: 'concept-chu-sa-co-tu',
    imageUrl: '/assets/aistudio/image_b744ad52.webp',
    caption: 'Cận cảnh góc cao bên chum nước thả cánh hoa, ánh sáng chiaroscuro làm nổi bật đường nét gương mặt và bàn tay.',
    cameraExif: 'Sony A7 · 50mm f/2.0 · Top-Down Chiaroscuro',
    sourceNote: 'Chu Sa Cổ Tự',
    createdAt: '2026-12-16',
  },
  {
    id: 'tungsten-frame-01',
    title: 'Chân Dung Ánh Sáng Tungsten 3200K',
    category: 'portrait',
    conceptId: 'concept-tungsten-noir',
    imageUrl: '/src/assets/images/concept_tungsten_portrait_1797438842829.jpg',
    caption: 'Key light tungsten kết hợp rim light tách viền tóc sắc nét trên nền tối sâu.',
    cameraExif: 'Sony A7 · 85mm f/1.4 GM · 3200K Key + Rim',
    sourceNote: 'DLee Concept Studio',
    createdAt: '2026-12-16',
  },
  {
    id: 'cinema-tvc-frame-01',
    title: 'Phim Trường TVC & Đạo Diễn Hình Ảnh',
    category: 'commercial',
    conceptId: 'concept-cinema-brand',
    imageUrl: '/src/assets/images/concept_cinema_tvc_1797438843281.jpg',
    caption: 'Hệ thống Cinema Rig 4K, ánh sáng LED Bi-Color và khói tạo chiều sâu khung hình thương hiệu.',
    cameraExif: 'Cinema Rig 4K · 35mm Cine Prime · Teal & Amber',
    sourceNote: 'DLee Concept Studio',
    createdAt: '2026-12-16',
  },
  {
    id: 'monochrome-frame-01',
    title: 'Monochrome Ánh Sáng Cửa Sổ',
    category: 'portrait',
    conceptId: 'concept-monochrome-soul',
    imageUrl: '/src/assets/images/concept_monochrome_fineart_1797438842811.jpg',
    caption: 'Dải sắc độ bạc đen trắng tinh tế với ánh sáng cửa sổ tự nhiên và hạt film 35mm.',
    cameraExif: 'Sony A7 · 50mm f/1.2 · Silver Halide Curve',
    sourceNote: 'DLee Concept Studio',
    createdAt: '2026-12-16',
  },
  {
    id: 'lifestyle-frame-01',
    title: 'Lookbook Sản Phẩm & Không Gian F&B',
    category: 'commercial',
    conceptId: 'concept-product-lifestyle',
    imageUrl: '/src/assets/images/concept_lifestyle_lookbook_1797438843975.jpg',
    caption: 'Ánh sáng nắng xiên giờ vàng tôn chất liệu gốm, da thuộc và không khí thương hiệu.',
    cameraExif: 'Sony A7 · 35mm f/1.4 · Natural Golden Hour',
    sourceNote: 'DLee Concept Studio',
    createdAt: '2026-12-16',
  },
  {
    id: 'event-frame-01',
    title: 'Ánh Đèn Sân Khấu & Keynote Sự Kiện',
    category: 'event',
    conceptId: 'concept-event-documentary',
    imageUrl: '/src/assets/images/concept_event_recap_1797438843912.jpg',
    caption: 'Tia spotlight cắt qua lớp khói sân khấu bắt trọn khoảnh khắc diễn giả và khán phòng.',
    cameraExif: 'Sony A7 · 70–200mm f/2.8 · Stage Ambient',
    sourceNote: 'DLee Concept Studio',
    createdAt: '2026-12-16',
  },
  {
    id: 'workshop-frame-01',
    title: 'Thực Chiến Quay Chụp & Setup Ánh Sáng',
    category: 'education',
    conceptId: 'concept-academy-workshop',
    imageUrl: '/src/assets/images/concept_media_workshop_1797438845176.jpg',
    caption: 'Hướng dẫn thực hành trực tiếp vận hành máy ảnh và đèn studio cho học viên & doanh nghiệp.',
    cameraExif: 'Sony A7 · 35mm f/1.8 · Studio Workshop',
    sourceNote: 'Đào tạo Truyền thông',
    createdAt: '2026-12-16',
  },
  {
    id: 'thanhngoc-frame-01',
    title: 'Đối Xứng Điện Ngói Xanh',
    category: 'portrait',
    conceptId: 'concept-thanh-ngoc-co-mieu',
    imageUrl: '/assets/aistudio/image_51a90671.webp',
    caption: 'Bố cục đối xứng trục chính trước mái ngói xanh cổ kính và hàng cột rồng đá chạm khắc.',
    cameraExif: 'Sony A7 · 24mm f/4 · Architectural Symmetry',
    sourceNote: 'Thanh Ngọc Cổ Miếu',
    createdAt: '2026-12-16',
  },
  {
    id: 'thanhngoc-frame-02',
    title: 'Trâm Ngọc & Quạt Ren Đen',
    category: 'portrait',
    conceptId: 'concept-thanh-ngoc-co-mieu',
    imageUrl: '/assets/aistudio/image_c4c357df.webp',
    caption: 'Cận cảnh chân dung ánh nắng xiên làm nổi bật trâm ngọc cài tóc, họa tiết gấm đồng và quạt ren đen.',
    cameraExif: 'Sony A7 · 85mm f/1.4 · Golden Rim Light',
    sourceNote: 'Thanh Ngọc Cổ Miếu',
    createdAt: '2026-12-16',
  },
  {
    id: 'thanhngoc-frame-03',
    title: 'Khung Cửa Nguyệt Môn',
    category: 'portrait',
    conceptId: 'concept-thanh-ngoc-co-mieu',
    imageUrl: '/assets/aistudio/image_593c372d.webp',
    caption: 'Đóng khung chủ thể qua vòm trăng tròn trên nền tường đá xám cổ điển.',
    cameraExif: 'Sony A7 · 50mm f/2.0 · Moon-Gate Frame',
    sourceNote: 'Thanh Ngọc Cổ Miếu',
    createdAt: '2026-12-16',
  },
  {
    id: 'thanhngoc-frame-04',
    title: 'Bên Lầu Đá Chạm Rồng',
    category: 'portrait',
    conceptId: 'concept-thanh-ngoc-co-mieu',
    imageUrl: '/assets/aistudio/image_b92b68f3.webp',
    caption: 'Dáng nghiêng thanh thoát trên bậc đá trước lư hương và cột trụ chạm khắc tinh xảo.',
    cameraExif: 'Sony A7 · 85mm f/1.8 · Soft Daylight',
    sourceNote: 'Thanh Ngọc Cổ Miếu',
    createdAt: '2026-12-16',
  },
  {
    id: 'thanhngoc-frame-05',
    title: 'Ô Giấy Tua Đỏ Tĩnh Lặng',
    category: 'portrait',
    conceptId: 'concept-thanh-ngoc-co-mieu',
    imageUrl: '/assets/aistudio/image_e9e2a78a.webp',
    caption: 'Nền tường đá tối giản tôn trọn phom dáng sườn xám rêu và chiếc ô giấy tua đỏ.',
    cameraExif: 'Sony A7 · 50mm f/1.8 · Diffused Light',
    sourceNote: 'Thanh Ngọc Cổ Miếu',
    createdAt: '2026-12-16',
  },
  {
    id: 'thanhngoc-frame-06',
    title: 'Dưới Vòm Long Phụng',
    category: 'portrait',
    conceptId: 'concept-thanh-ngoc-co-mieu',
    imageUrl: '/assets/aistudio/image_7f05d5df.webp',
    caption: 'Góc rộng thu trọn vòm trần vẽ rồng phượng và đèn lồng đỏ giữa sân miếu.',
    cameraExif: 'Sony A7 · 24mm f/2.8 · Wide Courtyard',
    sourceNote: 'Thanh Ngọc Cổ Miếu',
    createdAt: '2026-12-16',
  },
  {
    id: 'thanhngoc-frame-07',
    title: 'Bậc Tam Cấp Cổ Tự',
    category: 'portrait',
    conceptId: 'concept-thanh-ngoc-co-mieu',
    imageUrl: '/assets/aistudio/image_f5cc90a6.webp',
    caption: 'Dáng ngồi tĩnh tại trên bậc đá granite với hậu cảnh cột rồng xóa phông sâu.',
    cameraExif: 'Sony A7 · 85mm f/1.4 · Creamy Bokeh',
    sourceNote: 'Thanh Ngọc Cổ Miếu',
    createdAt: '2026-12-16',
  },
  {
    id: 'lamcham-frame-01',
    title: 'Giữa Vườn Chum Sành & Song Đăng',
    category: 'portrait',
    conceptId: 'concept-lam-cham-truc-vien',
    imageUrl: '/assets/aistudio/image_f04d48b1.webp',
    caption: 'Khung hình ngang trung tâm ngồi giữa hàng chum sành cổ dưới mái ngói âm dương và cặp đèn lồng vàng.',
    cameraExif: 'Sony A7 · 35mm f/2.0 · Dappled Courtyard',
    sourceNote: 'Lam Chàm Trúc Viên',
    createdAt: '2026-12-16',
    orientation: 'landscape',
  },
  {
    id: 'lamcham-frame-02',
    title: 'Bên Trụ Gỗ & Đèn Lồng Vàng',
    category: 'portrait',
    conceptId: 'concept-lam-cham-truc-vien',
    imageUrl: '/assets/aistudio/image_b88f5e2f.webp',
    caption: 'Chân dung trung cảnh bên hiên gỗ chạm khắc và đèn lồng giấy vàng ấm áp.',
    cameraExif: 'Sony A7 · 85mm f/1.8 · Natural Porch Light',
    sourceNote: 'Lam Chàm Trúc Viên',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'lamcham-frame-03',
    title: 'Nắng Xiên Rặng Trúc Xanh',
    category: 'portrait',
    conceptId: 'concept-lam-cham-truc-vien',
    imageUrl: '/assets/aistudio/image_91632f3d.webp',
    caption: 'Ánh nắng chiều xuyên qua rặng trúc in bóng lên tường trình và tà áo lam chàm.',
    cameraExif: 'Sony A7 · 50mm f/1.8 · Bamboo Shadow',
    sourceNote: 'Lam Chàm Trúc Viên',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'lamcham-frame-04',
    title: 'Tựa Chum Dưới Bóng Lá',
    category: 'portrait',
    conceptId: 'concept-lam-cham-truc-vien',
    imageUrl: '/assets/aistudio/image_26b3e670.webp',
    caption: 'Khoảnh khắc trầm tư bên chum sành lớn trước ngưỡng cửa gỗ cổ.',
    cameraExif: 'Sony A7 · 50mm f/2.0 · Golden Afternoon',
    sourceNote: 'Lam Chàm Trúc Viên',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'lamcham-frame-05',
    title: 'Ngưỡng Cửa Gỗ & Nhành Chuối Rừng',
    category: 'portrait',
    conceptId: 'concept-lam-cham-truc-vien',
    imageUrl: '/assets/aistudio/image_3c2703c4.webp',
    caption: 'Bố cục đối xứng nơi bậu cửa gỗ tối, tôn sắc đỏ hoa chuối rừng và trang sức bạc.',
    cameraExif: 'Sony A7 · 35mm f/2.0 · Doorway Frame',
    sourceNote: 'Lam Chàm Trúc Viên',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'lamcham-frame-06',
    title: 'Nhịp Bước Trên Cầu Gỗ',
    category: 'portrait',
    conceptId: 'concept-lam-cham-truc-vien',
    imageUrl: '/assets/aistudio/image_85568219.webp',
    caption: 'Góc nghiêng tôn đường nét trâm cài bạc, hoa tai và sắc lụa lam ngọc chuyển động.',
    cameraExif: 'Sony A7 · 85mm f/1.4 · Side Profile',
    sourceNote: 'Lam Chàm Trúc Viên',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'lamcham-frame-07',
    title: 'Sau Nhành Lá Hiên Nhà',
    category: 'portrait',
    conceptId: 'concept-lam-cham-truc-vien',
    imageUrl: '/assets/aistudio/image_cae26a90.webp',
    caption: 'Tiền cảnh cành cây xóa phông mềm mại dẫn ánh nhìn vào thần thái tĩnh lặng nơi hiên nhà.',
    cameraExif: 'Sony A7 · 85mm f/1.4 · Foreground Bokeh',
    sourceNote: 'Lam Chàm Trúc Viên',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'lamcham-frame-08',
    title: 'Tường Trình & Khóm Trúc Mờ',
    category: 'portrait',
    conceptId: 'concept-lam-cham-truc-vien',
    imageUrl: '/assets/aistudio/image_f830c071.webp',
    caption: 'Khung hình toàn thân nép bên bức tường trình đất qua lớp lá trúc xanh tiền cảnh.',
    cameraExif: 'Sony A7 · 50mm f/1.8 · Framed Foliage',
    sourceNote: 'Lam Chàm Trúc Viên',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'thanhtinh-frame-01',
    title: 'Tà Lụa Bay Giữa Sân Võ Miếu',
    category: 'portrait',
    conceptId: 'concept-thanh-tinh-vo-mieu',
    imageUrl: '/assets/aistudio/image_6279208d.webp',
    caption: 'Khung ngang toàn cảnh trước Thất Phủ Võ Miếu, dải voan xanh cobalt tung dài dẫn hướng ánh nhìn.',
    cameraExif: 'Sony A7 · 24mm f/3.2 · Courtyard Wide',
    sourceNote: 'Thanh Tĩnh Võ Miếu',
    createdAt: '2026-12-16',
    orientation: 'landscape',
  },
  {
    id: 'thanhtinh-frame-02',
    title: 'Dưới Tán Ô Phủ Lụa Cobalt',
    category: 'portrait',
    conceptId: 'concept-thanh-tinh-vo-mieu',
    imageUrl: '/assets/aistudio/image_b2c87ac8.webp',
    caption: 'Lớp voan xanh trong suốt trùm qua ô họa tiết tạo hiệu ứng thị giác mềm mại trước mảng tường khảm cổ.',
    cameraExif: 'Sony A7 · 50mm f/2.0 · Sheer Veil Frame',
    sourceNote: 'Thanh Tĩnh Võ Miếu',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'thanhtinh-frame-03',
    title: 'Khung Cửa Đối Liễn & Ô Thanh Lam',
    category: 'portrait',
    conceptId: 'concept-thanh-tinh-vo-mieu',
    imageUrl: '/assets/aistudio/image_842e993e.webp',
    caption: 'Bố cục đối xứng nơi ngưỡng cửa cổ với hai hàng câu đối đỏ và bức họa mai trúc phía trên.',
    cameraExif: 'Sony A7 · 35mm f/2.5 · Architectural Doorway',
    sourceNote: 'Thanh Tĩnh Võ Miếu',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'thanhtinh-frame-04',
    title: 'Ngoái Nhìn Trước Cổng Đá Khắc',
    category: 'portrait',
    conceptId: 'concept-thanh-tinh-vo-mieu',
    imageUrl: '/assets/aistudio/image_1581a8d9.webp',
    caption: 'Góc quay lưng ngoái nhìn tôn phom đầm gấm lam ngọc và tà lụa phủ dài trước cổng đá chạm khắc.',
    cameraExif: 'Sony A7 · 50mm f/1.8 · Over-Shoulder Portrait',
    sourceNote: 'Thanh Tĩnh Võ Miếu',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'thanhtinh-frame-05',
    title: 'Nắng Xuyên Cổ Thụ & Sóng Lụa',
    category: 'portrait',
    conceptId: 'concept-thanh-tinh-vo-mieu',
    imageUrl: '/assets/aistudio/image_01843f1f.webp',
    caption: 'Tia nắng ngược sáng xuyên tán cổ thụ rọi sáng tà voan bay rộng trước mái ngói lưu ly vàng.',
    cameraExif: 'Sony A7 · 50mm f/2.0 · Sunbeam Backlight',
    sourceNote: 'Thanh Tĩnh Võ Miếu',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'thanhtinh-frame-06',
    title: 'Bên Khung Cửa Trầm & Ô Pha Lê',
    category: 'portrait',
    conceptId: 'concept-thanh-tinh-vo-mieu',
    imageUrl: '/assets/aistudio/image_46514967.webp',
    caption: 'Chân dung bán thân nép bên khuôn cửa cũ, tán ô họa tiết hoa bướm đính hạt làm nền tôn nét thanh tú.',
    cameraExif: 'Sony A7 · 85mm f/1.8 · Soft Afternoon Light',
    sourceNote: 'Thanh Tĩnh Võ Miếu',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'thanhtinh-frame-07',
    title: 'Chuyển Động Dải Lụa Lam',
    category: 'portrait',
    conceptId: 'concept-thanh-tinh-vo-mieu',
    imageUrl: '/assets/aistudio/image_c0dd1879.webp',
    caption: 'Khoảnh khắc tay nâng dải voan xanh lướt ngang tiền cảnh trên nền bức bích họa mờ sâu.',
    cameraExif: 'Sony A7 · 85mm f/1.4 · Motion Foreground',
    sourceNote: 'Thanh Tĩnh Võ Miếu',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'thanhtinh-frame-08',
    title: 'Cận Cảnh Gấm Hoa & Tua Đỏ',
    category: 'portrait',
    conceptId: 'concept-thanh-tinh-vo-mieu',
    imageUrl: '/assets/aistudio/image_9f6aaafe.webp',
    caption: 'Khung hình beauty cận cảnh nổi bật họa tiết gấm thêu tinh xảo, tay cầm cán ô gắn tua đỏ hỷ.',
    cameraExif: 'Sony A7 · 85mm f/1.4 · Editorial Beauty',
    sourceNote: 'Thanh Tĩnh Võ Miếu',
    createdAt: '2026-12-16',
    orientation: 'portrait',
  },
  {
    id: 'bachngoc-frame-01',
    title: 'Bước Qua Cổng Hoa Trong Nắng Mai',
    category: 'event',
    conceptId: 'concept-bach-ngoc-hy-le',
    imageUrl: '/assets/aistudio/image_321c659e.webp',
    caption: 'Khoảnh khắc cô dâu chú rể nâng cao tay hân hoan bước dưới cổng hoa trắng hồng giữa đội hình chúc phúc.',
    cameraExif: 'Sony A7 · 35mm f/2.0 · Candid Ceremony',
    sourceNote: 'Bạch Ngọc Hỷ Lễ',
    createdAt: '2026-12-17',
    orientation: 'landscape',
  },
  {
    id: 'bachngoc-frame-02',
    title: 'Áo Dài Trắng & Đội Hình Hồng Phấn',
    category: 'event',
    conceptId: 'concept-bach-ngoc-hy-le',
    imageUrl: '/assets/aistudio/image_b50f395c.webp',
    caption: 'Cô dâu áo dài trắng nổi bật tại trung tâm cùng năm phù dâu diện áo dài hồng phấn cầm bao lì xì đỏ.',
    cameraExif: 'Sony A7 · 50mm f/2.2 · Natural Light',
    sourceNote: 'Bạch Ngọc Hỷ Lễ',
    createdAt: '2026-12-17',
    orientation: 'landscape',
  },
  {
    id: 'bachngoc-frame-03',
    title: 'Dưới Cổng Hoa & Lụa Hồng TĐ',
    category: 'event',
    conceptId: 'concept-bach-ngoc-hy-le',
    imageUrl: '/assets/aistudio/image_9c3cd65a.webp',
    caption: 'Bản dàn trang tạp chí kết hợp ba khung hình cô dâu cùng ô giấy trắng bên cổng rạp lụa hồng monogram TĐ.',
    cameraExif: 'Sony A7 · 50mm & 85mm · Editorial Spread',
    sourceNote: 'Bạch Ngọc Hỷ Lễ',
    createdAt: '2026-12-17',
    orientation: 'landscape',
  },
  {
    id: 'bachngoc-frame-04',
    title: 'Save the Date — Nét Dịu Dàng Bạch Ngọc',
    category: 'event',
    conceptId: 'concept-bach-ngoc-hy-le',
    imageUrl: '/assets/aistudio/image_d28c389d.webp',
    caption: 'Thiết kế dàn trang Save the Date với chân dung ngồi thanh tú và góc nghiêng áo dài ẩn hiện sau cụm hoa trắng.',
    cameraExif: 'Sony A7 · 85mm f/1.8 · Soft Indoor Daylight',
    sourceNote: 'Bạch Ngọc Hỷ Lễ',
    createdAt: '2026-12-17',
    orientation: 'landscape',
  },
  {
    id: 'bachngoc-frame-05',
    title: 'Toàn Cảnh Cổng Lễ Monogram TĐ',
    category: 'event',
    conceptId: 'concept-bach-ngoc-hy-le',
    imageUrl: '/assets/aistudio/image_08d1b237.webp',
    caption: 'Khung hình dọc trọn vẹn cổng rạp trắng hồng gắn chữ TĐ cùng đội hình cô dâu và phù dâu rạng rỡ.',
    cameraExif: 'Sony A7 · 35mm f/2.8 · Full-Length Group',
    sourceNote: 'Bạch Ngọc Hỷ Lễ',
    createdAt: '2026-12-17',
    orientation: 'portrait',
  },
  {
    id: 'bachngoc-frame-06',
    title: 'Kiến Trúc Gia Tiên & Khoảnh Khắc Nâng Tay',
    category: 'event',
    conceptId: 'concept-bach-ngoc-hy-le',
    imageUrl: '/assets/aistudio/image_825fd66a.webp',
    caption: 'Bố cục ghép lớp đa tầng hòa quyện nếp mái ngói đỏ gia tiên cùng khung hình cặp đôi giữa nền trời xanh.',
    cameraExif: 'Sony A7 · 24mm & 35mm · Multi-Layer Collage',
    sourceNote: 'Bạch Ngọc Hỷ Lễ',
    createdAt: '2026-12-17',
    orientation: 'portrait',
  },
  {
    id: 'bachngoc-frame-07',
    title: 'Triptych Ba Nhịp Cảm Xúc Hỷ Lễ',
    category: 'event',
    conceptId: 'concept-bach-ngoc-hy-le',
    imageUrl: '/assets/aistudio/image_bbaf0326.webp',
    caption: 'Dải ảnh ba tầng kể lại trọn mạch lễ ăn hỏi: chụp cùng dàn phù dâu, bước qua cổng hoa và vẫy tay chúc mừng.',
    cameraExif: 'Sony A7 · 35mm & 50mm · Story Triptych',
    sourceNote: 'Bạch Ngọc Hỷ Lễ',
    createdAt: '2026-12-17',
    orientation: 'portrait',
  },
  {
    id: 'bachngoc-frame-08',
    title: 'Cận Cảnh Mấn Trắng & Bàn Tay Ngọc Trai',
    category: 'event',
    conceptId: 'concept-bach-ngoc-hy-le',
    imageUrl: '/assets/aistudio/image_c7d4851e.webp',
    caption: 'Ba khung cận cảnh liên hoàn từ nụ cười, góc nghiêng khép hờ đến chi tiết nhẫn cưới và bộ nail đính ngọc trai.',
    cameraExif: 'Sony A7 · 85mm f/1.4 · Beauty & Macro Detail',
    sourceNote: 'Bạch Ngọc Hỷ Lễ',
    createdAt: '2026-12-17',
    orientation: 'portrait',
  },
];


