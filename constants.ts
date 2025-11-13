import { Project, BlogPost, Skill, SocialLink, ResearchProject, Publication, Award, YouTubeInfo, Education, Certification, TimelineEvent, Highlight, CommunicationHighlight } from './types.ts';
// FIX: Import 'Award' icon from lucide-react and alias it as 'AwardIcon' to resolve name conflict with 'Award' type.
// FIX: Add Mic and Youtube icons for the Communication & Outreach section.
import { Github, Linkedin, Book, Briefcase, BookOpen, UserCheck, FileText, Users, Award as AwardIcon, Languages, Mic, Youtube } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "MD. SABBIR RAHMAN AKASH",
  title: "Computer Vision & Sustainable Technology Researcher | Business Development Strategist",
  bio: "Passionate about driving global change through innovation, seeking a Ph.D. in Computer Engineering to advance computer vision and sustainable technology through research and industry experience.",
  emails: [
    { address: "sabbir4development@gmail.com", purpose: "For professional work" },
    { address: "sabbir4research@gmail.com", purpose: "For research work" },
  ],
  location: "Dhaka, Bangladesh",
};

export const HIGHLIGHTS: Highlight[] = [
  { icon: FileText, title: '4+ Publications', description: 'Published in international journals and conferences on sustainable technology.' },
  { icon: Users, title: 'Leadership Roles', description: 'Founded a research-focused club and led teams of over 40 members.' },
  { icon: AwardIcon, title: 'Multiple Awards', description: 'Recognized for poster presentations, innovation, and IT-based case studies.' },
  { icon: Languages, title: 'IELTS Band 7', description: 'Demonstrated English proficiency for academic and professional success.' },
];

// FIX: Add and export COMMUNICATION_HIGHLIGHTS to resolve import error in Home.tsx. This data is for the Communication & Outreach section.
export const COMMUNICATION_HIGHLIGHTS: CommunicationHighlight[] = [
  { icon: FileText, value: '4+', label: 'Publications' },
  { icon: Users, value: '40+', label: 'Team Members Led' },
  { icon: Mic, value: '4', label: 'Podcasts Hosted' },
  { icon: Youtube, value: '2', label: 'YouTube Channels' },
];

export const SKILLS: Skill[] = [
  { name: 'Computer Vision (YOLOv8, Detectron2)', level: 95 },
  { name: 'Machine Learning (PyTorch, OpenCV)', level: 90 },
  { name: 'Programming (Python, C++, SQL)', level: 88 },
  { name: 'Business Development & Strategy', level: 92 },
  { name: 'Embedded Systems (Jetson Nano, Linux)', level: 80 },
  { name: 'Public Speaking & Presentation', level: 98 },
];

export const EDUCATION: Education[] = [
  {
    institution: 'Khulna University of Engineering & Technology (KUET)',
    degree: 'B.Sc in Leather Engineering (CGPA 3.27 out of 4.00)',
    duration: '2019 - March 2024',
    details: [
      'Studied at a prestigious Top #2 Public Engineering University in Bangladesh.',
      'Participated in four semesters of undergraduate research resulting in 1 thesis, 3 conference papers, and 1 journal publication.',
      'Medium of instruction was English.',
    ],
    thesisTitle: 'Development of an Automated Grading System for Finished Leather',
    images: [
        'https://picsum.photos/seed/kuet1/800/600',
        'https://picsum.photos/seed/kuet2/800/600',
        'https://picsum.photos/seed/kuet3/800/600',
        'https://picsum.photos/seed/kuet4/800/600',
        'https://picsum.photos/seed/kuet5/800/600',
        'https://picsum.photos/seed/kuet6/800/600',
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'Google Data Analytics Professional Certificate', provider: 'Coursera', duration: '9 months' },
  { name: 'Phitron: CSE Fundamentals with Phitron', provider: 'Online Bootcamp', details: 'Covered core CS topics including C, C++, Data Structures, Algorithms, OOP with Python, and Database Systems.'},
  { name: 'Introduction to Artificial Intelligence (AI)', provider: 'Coursera' },
  { name: 'Data Science for Everyone', provider: 'DataCamp' },
  { name: 'Intermediate Python', provider: 'DataCamp' },
  { name: 'Introduction to Python', provider: 'DataCamp' },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
    {
        type: 'teaching',
        icon: BookOpen,
        title: 'Mathematics & Computer Science Lecturer',
        subtitle: 'East West School & College',
        duration: 'June 2025 - Continuing',
        description: [
            'Teaching Edexcel O Level & A Level Computer Science and Mathematics.',
            'Designed curriculum-aligned lessons on algorithms, Python programming, and system fundamentals.',
            'Mentored students on computational thinking and academic research basics.',
            'Handled administrative tasks including scheduling, record keeping, and staff coordination.',
        ]
    },
    {
        type: 'professional',
        icon: Briefcase,
        title: 'Junior Officer- Business Development',
        subtitle: 'Picard - A Reputed Leather Bag manufacturing company',
        duration: 'Jan 2025 - June 2025',
        description: [
          'Worked on leather bag development for Calvin Klein (CK) and Tommy Hilfiger (TH).',
          'Communicated with buyers, developed prototypes as per feedback and reviewed spec sheets.',
          'Ordered sample materials, tracked in-house sample progress, and maintained documentation.',
          'Presented innovative, tech-driven process improvements to management, enhancing production efficiency and demonstrating strong strategic communication.'
        ]
    },
    {
        type: 'professional',
        icon: Briefcase,
        title: 'Computer Vision Engineer',
        subtitle: 'Mart Builders',
        duration: 'June 2024 - Dec 2024',
        description: [
          'Worked with PyTorch, OpenCV, Linux System, & NVidia Jetson Nano.',
          'Trained & deployed YOLOv8 on Jetson Nano (4gb) for real-time segmentation via camera (c270).',
          'Led AI integration in a Mars rover-inspired robot for gas pipeline crack and defect detection.'
        ]
    },
    {
        type: 'leadership',
        icon: UserCheck,
        title: 'Founder & President',
        subtitle: 'Neuronite, KUET',
        duration: 'May 2023 - Mar 2024',
        description: [
            'Established a club and led a 40-member executive team, impacting thousands.',
            'Led 9 programs in 1 year (workshops, podcasts, coaching, event launching).',
            'Focused on developing a research-based organization in AI, Machine Learning, and Image Processing.',
        ],
        image: 'https://i.imgur.com/wYKiVUA.png',
    },
    {
        type: 'teaching',
        icon: BookOpen,
        title: 'Instructor',
        subtitle: 'Neuronite, KUET',
        duration: 'May 2023 - Mar 2024',
        description: [
            'Conducted classes on C programming, data structures, and algorithms.',
            'Designed the syllabus and arranged written and practical exams.',
        ]
    },
    {
        type: 'professional',
        icon: Briefcase,
        title: 'Internship',
        subtitle: 'Apex Footwear Limited',
        duration: 'Jan 2023 - Feb 2023',
        description: [
          'Conducted industry research on production and quality control and prepared recommendations for maximum return on investment.',
          'Provided General managers with insights about implementing new technology (automation) and shared business plans/ideas.'
        ]
    },
    {
        type: 'leadership',
        icon: UserCheck,
        title: 'Senior Executive of IT & Resources',
        subtitle: 'KUET Career Club',
        duration: 'Mar 2022 - Mar 2023',
        description: [
            'Hosted & organized 4 career-oriented podcasts as Career Impact Leader.',
            'Managed a junior executive panel and organized 13 programs in 1 year.',
        ]
    },
    {
        type: 'leadership',
        icon: UserCheck,
        title: 'Assistant Training Officer',
        subtitle: 'Prism, KUET',
        duration: 'Apr 2022 - Mar 2023',
        description: [
            'Developed evaluation questions for workshops on data analysis, Excel, etc.',
            'Monitored the quality of classes and class materials.',
        ]
    },
    {
        type: 'professional',
        icon: Briefcase,
        title: 'Co-founder, IT Incubation Centre',
        subtitle: 'Bopon, KUET',
        duration: 'Apr 2022 - Oct 2022',
        description: [
          'Worked to establish a platform for Consumers, Farmers, and Researchers.',
          'Engaged in the business development sector to grow the platform.'
        ]
    },
    {
        type: 'leadership',
        icon: UserCheck,
        title: 'IT & Content Creation Officer',
        subtitle: 'KUET Robotics & IoT Club',
        duration: 'Mar 2022 - 2024',
        description: [
            'Used Photoshop, Premier Pro, Illustrator, Canva, etc. to create different content.',
            'Provided technical support during workshops and events.',
        ]
    },
    {
        type: 'professional',
        icon: Briefcase,
        title: 'Executive Planner',
        subtitle: 'Wingardea',
        duration: 'June 2021 - Nov 2021',
        description: [
          'Worked on planning before launching events/products for an online e-commerce startup.',
          'Conducted research to develop strategies based on the latest industry trends.'
        ]
    },
    {
        type: 'teaching',
        icon: BookOpen,
        title: 'Founder & Teacher',
        subtitle: 'ParallelX Academia',
        duration: 'May 2020 - Present',
        description: [
            'Founded an online organization focusing on the promotion of STEM knowledge.',
            'Acted as a teacher for mathematics, programming, and Science.',
            'Created an opportunity for others to share their knowledge with the world.',
        ]
    },
];

export const PROJECTS: Project[] = [
  {
    slug: 'automated-leather-grading',
    title: 'Automated Grading System for Finished Leather',
    category: 'Computer Vision',
    thumbnail: 'https://picsum.photos/seed/leather/600/400',
    description: 'A computer vision system using Detectron2 and YOLOv8 for automated defect detection in the leather industry.',
    longDescription: 'This thesis project involved the development of an automated system to grade finished leather. It employs Detectron2 with ResNet50 for defect instance segmentation and YOLOv8 for detecting hair roots. The system achieved high accuracy (mAP50: 0.995) using data collected from Apex Footwear Limited. It represents a significant step towards automating quality control in leather manufacturing.',
    images: ['https://picsum.photos/seed/leather-detail1/800/600', 'https://picsum.photos/seed/leather-detail2/800/600'],
    technologies: ['Python', 'Detectron2', 'YOLOv8', 'ResNet50', 'OpenCV', 'PyTorch'],
    repoLink: 'https://github.com/sabbir-the-faaz',
  },
  {
    slug: 'gas-pipeline-detection',
    title: 'Real-Time Gas Pipeline Defect Detection',
    category: 'Embedded AI',
    thumbnail: 'https://picsum.photos/seed/pipeline/600/400',
    description: 'An embedded AI system on a Jetson Nano for detecting cracks in gas pipelines in real-time.',
    longDescription: 'As a Computer Vision Engineer at Mart Builders, I researched and deployed models like YOLOv8 and Detectron2 on a Jetson Nano for real-time gas pipeline defect detection. This involved developing custom datasets, training models for high accuracy, and integrating the AI into a Mars rover-inspired robot for practical, real-world application.',
    images: ['https://picsum.photos/seed/pipeline-detail1/800/600', 'https://picsum.photos/seed/pipeline-detail2/800/600'],
    technologies: ['YOLOv8', 'Detectron2', 'Jetson Nano', 'PyTorch', 'OpenCV', 'Linux'],
    repoLink: 'https://github.com/sabbir-the-faaz',
  },
  {
    slug: 'ride-sharing-system',
    title: 'Ride-Sharing System',
    category: 'Software Engineering',
    thumbnail: 'https://picsum.photos/seed/ride/600/400',
    description: 'A Python-based OOP system for a ride-sharing service, handling user management and payment processing.',
    longDescription: 'Completed as part of the Phitron CSE Fundamentals bootcamp, this project is a Python-based Object-Oriented Programming system designed to simulate a ride-sharing service. It includes modules for user management (riders and drivers), ride matching algorithms, and payment processing, demonstrating core software engineering principles.',
    images: ['https://picsum.photos/seed/ride-detail1/800/600'],
    technologies: ['Python', 'Object-Oriented Programming', 'System Design'],
    repoLink: 'https://github.com/sabbir-the-faaz',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'the-rise-of-yolov8',
    title: 'The Rise of YOLOv8 in Real-Time Object Detection',
    date: '2023-10-26',
    author: PERSONAL_INFO.name,
    category: 'Computer Vision',
    excerpt: 'YOLOv8 is setting new standards in real-time object detection. In this post, we explore its architecture, performance improvements, and practical applications.',
    content: `
      <p>The YOLO (You Only Look Once) family of models has revolutionized real-time object detection. With each iteration, it gets faster and more accurate. The latest version, YOLOv8, continues this trend, offering state-of-the-art performance that is accessible to researchers and developers worldwide. This post explores what makes YOLOv8 a game-changer.</p>
    `,
    featuredImage: 'https://picsum.photos/seed/yolo/800/400',
  },
  {
    slug: 'sustainable-tech-solutions',
    title: 'Sustainable Technology: A Path to a Greener Future',
    date: '2023-09-15',
    author: PERSONAL_INFO.name,
    category: 'Sustainability',
    excerpt: 'Technology and sustainability can go hand-in-hand. This article discusses innovative research in areas like eco-friendly materials and waste management that can lead to a more sustainable planet.',
    content: `
      <p>My research into using bagasse for goatskin preservation and co-composting techniques for tannery waste are small examples of a larger movement: using scientific innovation for sustainability. This post will explore other exciting frontiers where technology is being used to solve critical environmental challenges.</p>
    `,
    featuredImage: 'https://picsum.photos/seed/green-tech/800/400',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/sabbir-the-faaz', icon: Github },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/md-sabbir-rahman-akash-78a70716b/', icon: Linkedin },
  { name: 'ResearchGate', url: 'https://www.researchgate.net/profile/Md-Sabbir-Rahman-Akash', icon: Book },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    slug: 'automated-leather-grading-research',
    title: 'Development of an Automated Grading System for Finished Leather',
    institution: 'Khulna University of Engineering & Technology (KUET)',
    duration: '2020 - 2024',
    supervisor: 'Prof. Dr. Md. Abul Hashem',
    image: 'https://picsum.photos/seed/leather-tech/800/400',
    description: [
      'Employed Detectron2 with ResNet50 for defect instance segmentation and YOLOv8 for hair root detection.',
      'Achieved high accuracy with Precision: 0.928, Recall: 0.977, and mAP50: 0.995.',
      'Collected and analyzed original leather samples from industry partner Apex Footwear Limited.',
    ],
    longDescription: 'This undergraduate thesis focuses on creating an automated system for grading finished leather, a critical quality control step in the leather industry. The system utilizes advanced computer vision techniques, specifically Detectron2 with a ResNet50 backbone for precise instance segmentation of various defects, and YOLOv8 for the challenging task of detecting hair roots. By training on a custom dataset collected from our industry partner, Apex Footwear Limited, the system achieved exceptional performance metrics. This research provides a robust and efficient alternative to manual inspection, paving the way for increased consistency and automation in leather manufacturing.',
    images: ['https://picsum.photos/seed/leather-tech-detail1/800/600', 'https://picsum.photos/seed/leather-tech-detail2/800/600'],
  },
  {
    slug: 'gas-pipeline-defect-detection-research',
    title: 'Real-Time Gas Pipeline Defect Detection',
    institution: 'Mart Builders, Computer Vision Engineer',
    duration: 'June 2024 - Dec 2024',
    image: 'https://picsum.photos/seed/pipeline-cv/800/400',
    description: [
      'Researched and deployed computer vision models (YOLOv8, Detectron2) on Jetson Nano.',
      'Developed custom datasets and trained models for high-accuracy crack detection.',
      'Integrated AI into a Mars rover-inspired robot for practical application in real-world problem-solving.',
    ],
    longDescription: 'As a Computer Vision Engineer at Mart Builders, this project involved researching and deploying state-of-the-art computer vision models like YOLOv8 and Detectron2 on an NVIDIA Jetson Nano. The goal was to create a real-time system for detecting cracks and defects in gas pipelines. This required developing custom datasets, fine-tuning the models for optimal accuracy on embedded hardware, and integrating the final AI solution into a Mars rover-inspired robot for practical, autonomous inspection tasks.',
    images: ['https://picsum.photos/seed/pipeline-cv-detail1/800/600'],
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4'
  },
  {
    slug: 'co-composting-tannery-waste-research',
    title: 'Atypical co-composting technique of managing tannery limed fleshing',
    institution: "Md. Abul Hashem's Lab",
    duration: 'Journal Publication Research',
    image: 'https://picsum.photos/seed/compost-science/800/400',
    description: [
      'Developed an atypical co-composting technique to transform tannery limed fleshing into nutrient-rich compost, reducing solid waste pollution.',
      'Ensured compost met nutrient and metal standards, offering a sustainable waste management solution.',
      'Designed the graphical abstract.',
    ],
    longDescription: 'This research, published in Waste Management Bulletin, introduces an innovative co-composting method for managing limed fleshing, a major solid waste product from tanneries. By combining tannery waste with organic materials, we developed a process that effectively transforms hazardous waste into a nutrient-rich compost suitable for agricultural use. The resulting compost was rigorously tested to ensure it met all standards for essential nutrients and heavy metal content, providing a viable and sustainable solution to a significant environmental challenge in the leather industry.',
    images: ['https://picsum.photos/seed/compost-science-detail1/800/600'],
  },
  {
    slug: 'sustainable-goatskin-preservation-research',
    title: 'Sustainable Goatskin Preservation using Bagasse',
    institution: 'International Scientific-Practical Conference Research',
    duration: '2020',
    image: 'https://i.imgur.com/cN9pjkI.png',
    description: [
        'Analyzed the qualitative aspects of the sample with respect to time.',
        'Conducted research on sustainable goat skin preservation methods using plant-based alternatives to reduce environmental impact.',
        'Developed the preservation paste and also the sample.'
    ],
    longDescription: 'Presented at an International Scientific-Practical Conference, this research explored the use of bagasse, a byproduct of sugarcane processing, as a sustainable alternative to traditional salts for preserving goatskins. The study involved developing a preservation paste from bagasse and analyzing its effectiveness over time. The results demonstrated a promising, eco-friendly method to reduce the high chloride content in tannery effluents, a major source of water pollution.',
  },
  {
    slug: 'chromium-adsorption-research',
    title: 'Adsorption of chromium from tannery wastewater on russet potato peel charcoal',
    institution: 'International Conference Research',
    duration: '2021',
    image: 'https://picsum.photos/seed/chemistry-water/800/400',
    description: [
        'Investigated chromium adsorption from tannery wastewater using russet potato peel charcoal as an eco-friendly adsorbent.',
        'Achieved 98.9% chromium removal, optimizing parameters like pH, contact time, and dose to meet discharge limits.',
    ],
    longDescription: 'This project investigated the use of activated charcoal derived from russet potato peels as a low-cost, eco-friendly adsorbent for removing chromium from tannery wastewater. We systematically optimized various parameters, including pH, contact time, and adsorbent dosage, to maximize removal efficiency. The process successfully achieved a 98.9% chromium removal rate, demonstrating a highly effective and sustainable method for treating industrial wastewater to meet environmental discharge standards.',
    images: ['https://i.imgur.com/9KAJR8t.png', 'https://i.imgur.com/Qgobdft.png', 'https://i.imgur.com/1JeMFXz.png'],
  },
  {
    slug: 'eco-brick-production-research',
    title: 'Laboratory scale brick production from leather buffing dust',
    institution: 'International Conference Research',
    duration: '2023',
    image: 'https://picsum.photos/seed/eco-brick/800/400',
    description: [
      'Developed eco-friendly bricks by incorporating leather buffing dust with clay, reducing tannery solid waste pollution.',
      'Achieved 9.2 MPa compressive strength at 5% buffing dust, demonstrating environmental and structural feasibility.',
    ],
    longDescription: 'This research focused on creating eco-friendly building materials by incorporating leather buffing dust, another significant tannery waste product, into traditional clay bricks. We tested various compositions and found that bricks with 5% buffing dust achieved a compressive strength of 9.2 MPa, meeting standards for certain construction applications. This work presents a dual benefit: reducing solid waste landfill and creating a value-added, sustainable construction material.',
    images: ['https://picsum.photos/seed/eco-brick-detail1/800/600', 'https://picsum.photos/seed/eco-brick-detail2/800/600'],
  },
  {
    slug: 'orange-peel-preservation-research',
    title: 'Biodegradable Solid Waste (Orange Peel) Preserved Goat Skin',
    institution: 'Poster Presentation Research',
    duration: '2023',
    image: 'https://picsum.photos/seed/orange-peel/800/400',
    description: [
      'Analyzed samples, interpreted results, and developed an organic solution for preserving raw skins.',
    ],
    longDescription: 'This award-winning poster presentation showcased research on using an organic solution derived from orange peels to preserve raw goat skins. The project involved sample analysis and result interpretation to validate the efficacy of this biodegradable alternative to conventional chemical preservation methods, contributing to greener practices in the leather industry.',
  },
  {
    slug: 'autofitting-footwear-research',
    title: 'Air-Technology-Based Autofitting Footwear with an Eco-friendly Composite',
    institution: 'Poster Presentation Research (with Prof. Md. Imrul kayes Limon)',
    duration: '2023',
    image: 'https://picsum.photos/seed/footwear-tech/800/400',
    description: [
      'Innovated the idea of using air for fitting of footwear.',
      'Studied on jute fiber based eco-friendly composite for footwear sole.',
    ],
    longDescription: 'This research, conducted in collaboration with Prof. Md. Imrul Kayes Limon, introduced two key innovations. The first is a concept for autofitting footwear using air-technology for personalized comfort. The second is the development of an eco-friendly composite material for footwear soles based on jute fiber, promoting the use of sustainable and locally sourced materials in the footwear industry.',
  },
  {
    slug: 'graphene-wall-sheet-research',
    title: 'Innovated Fe-doped graphene coated wall sheet for natural air cleaning and cooling',
    institution: 'Poster Presentation Research',
    duration: '2020',
    image: 'https://i.imgur.com/8s24M6i.png',
    description: [
      'Innovated an Fe-doped graphene coated wall sheet designed for natural air cleaning and cooling applications.',
    ],
    longDescription: 'This early-stage innovative project proposed the development of a wall sheet coated with Iron-doped graphene. The concept leverages the unique properties of this advanced material for passive air purification and natural cooling, potentially offering a sustainable solution for improving indoor environmental quality.',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    type: 'Journal',
    title: 'Atypical co-composting technique of managing tannery limed fleshing',
    details: 'Hashem, M. A., et al. (2024). Waste Management Bulletin, 1(4), 23-29.',
    link: 'https://doi.org/10.1016/j.wmb.2023.08.003',
  },
  {
    type: 'Conference',
    title: 'Laboratory scale brick production from leather buffing dust to manage solid waste in tannery',
    details: 'Hashem, M. A., Ahmed, T., Fuad, M. M., & Akash, M. S. R. (2023). WasteSafe 2023, Khulna, Bangladesh.',
  },
  {
    type: 'Conference',
    title: 'Adsorption of chromium from tannery wastewater on russet potato peel charcoal',
    details: 'Paul, S., Milu, M. S., Hashem, M. A., & Akash, M. S. R. (2021). ICSTB-2021, Dhaka, Bangladesh.',
  },
  {
    type: 'Conference',
    title: 'Bagasse for goatskin preservation to reduce chloride in soaking operation',
    details: 'Hashem, M. A., Rafid, M. M., & Akash, M. S. R. (2020). International Scientific-Practical Conference, Kyiv, Ukraine, May 14–15.',
  },
  {
    type: 'Poster Presentation',
    title: 'Developed fire-resistant automobile seat leather using biodegradable orange peel-preserved goat skin',
    details: 'Akash, M.S.R., et al. (2023). Presented at 4th Annual Seminar on Leather Sector, KUET.',
  },
  {
    type: 'Poster Presentation',
    title: 'Designed air-technology-based autofitting footwear with eco-friendly composite sole',
    details: 'Akash, M.S.R., et al. (2023). Presented at 4th Annual Seminar on Leather Sector, KUET.',
  },
  {
    type: 'Poster Presentation',
    title: 'Innovated Fe-doped graphene coated wall sheet for natural air cleaning and cooling',
    details: 'Akash, M.S.R., & Nafi, A. (2020). Presented at Khulna University of Engineering & Technology (KUET).',
  },
];

export const AWARDS: Award[] = [
  {
    slug: 'winner-best-poster-kuet-2023',
    title: 'Winner and Best Poster Presentation Award',
    organization: 'KUET Leather Engineering Seminar Series 2023',
    date: 'September 2023',
    description: 'Awarded for outstanding research on Biodegradable Solid Waste (Orange Peel) Preserved Goat Skin in the Production of Fire Resistance Automobile Seat Leather.',
    longDescription: 'Received the top prize and the award for the best poster presentation at the KUET Leather Engineering Seminar Series in 2023. The research focused on utilizing biodegradable solid waste, specifically orange peels, for preserving goat skin to produce fire-resistant automobile seat leather. This innovative approach addresses both waste management and the development of sustainable, high-performance materials for the automotive industry.',
    image: 'https://i.imgur.com/NZ4Z7zt.png',
    images: ['https://picsum.photos/seed/award1-detail1/800/600', 'https://picsum.photos/seed/award1-detail2/800/600'],
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4'
  },
  {
    slug: 'runners-up-innovation-olympiad-2021',
    title: 'First Runners Up',
    organization: 'Red & White Innovation Olympiad 1.0',
    date: 'January 2021',
    description: 'Recognized in a national level, health-based case study competition focused on brainstorming and researching new ideas.',
    longDescription: 'Our team secured the first runners-up position in this highly competitive national innovation olympiad. The challenge was to develop a novel, technology-driven solution to a pressing healthcare issue in Bangladesh. Our proposal involved a mobile health platform aimed at improving maternal and child health in rural areas through accessible information and remote consultations.',
    image: 'https://picsum.photos/seed/award2/400/200',
    images: ['https://picsum.photos/seed/award2-detail1/800/600'],
  },
  {
    slug: 'second-runners-up-redesign-2020',
    title: 'Second Runners Up',
    organization: 'Redesign 2020, IT-based Case Study Competition',
    date: 'December 2020',
    description: 'Awarded for creative solutions for project management software, organized by IIT, University of Dhaka.',
    longDescription: 'In this IT-based case study competition, we were tasked with redesigning a project management software to improve user experience and team collaboration. Our team achieved the second runners-up position by presenting a comprehensive solution that included a redesigned UI/UX, new feature integrations like AI-powered task scheduling, and a detailed implementation roadmap. The event was organized by the prestigious Institute of Information Technology (IIT) of the University of Dhaka.',
    image: 'https://picsum.photos/seed/award3/400/200',
    images: ['https://picsum.photos/seed/award3-detail1/800/600', 'https://picsum.photos/seed/award3-detail2/800/600'],
  },
  {
    slug: 'biz-bash-case-study-2020',
    title: '6th Position',
    organization: 'Biz Bash Case Study, KUET Career Club',
    date: 'May 2020',
    description: 'Placed in a business case study competition to research and identify new locations for a new business.',
    longDescription: 'This competition challenged teams to conduct market research and develop a strategic plan for a business looking to expand into new geographical locations. Our team earned the 6th position by delivering a data-driven analysis of potential markets, including competitive landscape, consumer demographics, and financial projections, ultimately recommending a strategic entry point for the business.',
    image: 'https://i.imgur.com/f3YBqjQ.png'
  },
  {
    slug: 'kuet-technical-scholarship-2019-2024',
    title: 'Technical Scholarship',
    organization: 'Khulna University of Engineering & Technology (KUET)',
    date: '2019 - 2024',
    description: 'Awarded a technical scholarship for four consecutive years based on academic merit.',
    longDescription: 'This scholarship was awarded by Khulna University of Engineering & Technology (KUET) in recognition of consistent academic excellence. It was provided for four consecutive years, supporting my undergraduate studies and acknowledging my strong performance in a competitive engineering program.',
    image: 'https://picsum.photos/seed/award5/400/200'
  }
];

export const YOUTUBE_INFO: YouTubeInfo = {
  title: 'Check Out My YouTube Channels',
  description: 'I create content about computer vision, programming, and sustainable technology. Join our communities on ParallelX Academia and Development4U to learn and innovate together!',
  channels: [
    {
      name: 'ParallelX Academia',
      url: 'https://www.youtube.com/@parallelxacademia8622',
      featuredVideoEmbedUrl: 'https://www.youtube-nocookie.com/embed/K8s1DzGeDj0'
    },
    {
      name: 'Development4U',
      url: 'https://www.youtube.com/@TheworldDevelopment4u'
    }
  ]
};