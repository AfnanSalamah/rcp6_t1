export type UserRole = 'Super Admin' | 'HR Manager' | 'Recruiter' | 'Interviewer' | 'Viewer';
export type UserStatus = 'Active' | 'Inactive' | 'Suspended';
export type UserDepartment =
  | 'Human Resources'
  | 'Technology'
  | 'Finance'
  | 'Operations'
  | 'Marketing'
  | 'Legal';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: UserDepartment;
  jobTitle: string;
  role: UserRole;
  status: UserStatus;
  lastLogin: string;
  avatar: string;
  createdAt: string;
}

export const ROLES: UserRole[] = ['Super Admin', 'HR Manager', 'Recruiter', 'Interviewer', 'Viewer'];
export const DEPARTMENTS: UserDepartment[] = [
  'Human Resources', 'Technology', 'Finance', 'Operations', 'Marketing', 'Legal',
];
export const STATUSES: UserStatus[] = ['Active', 'Inactive', 'Suspended'];

export const initialUsers: User[] = [
  {
    id: '1',
    firstName: 'Layla',
    lastName: 'Al-Rashidi',
    email: 'layla.rashidi@talentflow.ai',
    phone: '+966 50 111 2233',
    department: 'Human Resources',
    jobTitle: 'Chief HR Officer',
    role: 'Super Admin',
    status: 'Active',
    lastLogin: '2026-06-04 09:15',
    avatar: 'LA',
    createdAt: '2025-01-10',
  },
  {
    id: '2',
    firstName: 'Omar',
    lastName: 'Al-Zahrani',
    email: 'omar.zahrani@talentflow.ai',
    phone: '+966 54 222 3344',
    department: 'Human Resources',
    jobTitle: 'HR Manager',
    role: 'HR Manager',
    status: 'Active',
    lastLogin: '2026-06-04 08:42',
    avatar: 'OZ',
    createdAt: '2025-02-14',
  },
  {
    id: '3',
    firstName: 'Sara',
    lastName: 'Al-Otaibi',
    email: 'sara.otaibi@talentflow.ai',
    phone: '+966 55 333 4455',
    department: 'Human Resources',
    jobTitle: 'Senior Recruiter',
    role: 'Recruiter',
    status: 'Active',
    lastLogin: '2026-06-03 17:30',
    avatar: 'SO',
    createdAt: '2025-03-01',
  },
  {
    id: '4',
    firstName: 'Khalid',
    lastName: 'Ibrahim',
    email: 'khalid.ibrahim@talentflow.ai',
    phone: '+966 56 444 5566',
    department: 'Technology',
    jobTitle: 'Technical Interviewer',
    role: 'Interviewer',
    status: 'Active',
    lastLogin: '2026-06-02 11:00',
    avatar: 'KI',
    createdAt: '2025-03-15',
  },
  {
    id: '5',
    firstName: 'Nora',
    lastName: 'Al-Qahtani',
    email: 'nora.qahtani@talentflow.ai',
    phone: '+966 55 555 6677',
    department: 'Human Resources',
    jobTitle: 'Talent Acquisition Specialist',
    role: 'Recruiter',
    status: 'Active',
    lastLogin: '2026-06-04 10:05',
    avatar: 'NQ',
    createdAt: '2025-04-10',
  },
  {
    id: '6',
    firstName: 'Faris',
    lastName: 'Al-Dosari',
    email: 'faris.dosari@talentflow.ai',
    phone: '+966 50 666 7788',
    department: 'Finance',
    jobTitle: 'Finance Recruiter',
    role: 'Recruiter',
    status: 'Inactive',
    lastLogin: '2026-05-20 09:00',
    avatar: 'FD',
    createdAt: '2025-04-22',
  },
  {
    id: '7',
    firstName: 'Rania',
    lastName: 'El-Masri',
    email: 'rania.masri@talentflow.ai',
    phone: '+966 54 777 8899',
    department: 'Operations',
    jobTitle: 'HR Coordinator',
    role: 'Viewer',
    status: 'Active',
    lastLogin: '2026-06-01 14:20',
    avatar: 'RE',
    createdAt: '2025-05-05',
  },
  {
    id: '8',
    firstName: 'Yasser',
    lastName: 'Al-Ghamdi',
    email: 'yasser.ghamdi@talentflow.ai',
    phone: '+966 58 888 9900',
    department: 'Technology',
    jobTitle: 'HR Manager – Tech',
    role: 'HR Manager',
    status: 'Active',
    lastLogin: '2026-06-04 07:55',
    avatar: 'YG',
    createdAt: '2025-05-18',
  },
  {
    id: '9',
    firstName: 'Hana',
    lastName: 'Al-Zubaidi',
    email: 'hana.zubaidi@talentflow.ai',
    phone: '+966 50 999 0011',
    department: 'Marketing',
    jobTitle: 'Employer Branding',
    role: 'Viewer',
    status: 'Suspended',
    lastLogin: '2026-04-15 16:45',
    avatar: 'HZ',
    createdAt: '2025-06-01',
  },
  {
    id: '10',
    firstName: 'Tariq',
    lastName: 'Al-Malki',
    email: 'tariq.malki@talentflow.ai',
    phone: '+966 59 000 1122',
    department: 'Legal',
    jobTitle: 'Legal HR Advisor',
    role: 'Interviewer',
    status: 'Active',
    lastLogin: '2026-06-03 13:10',
    avatar: 'TM',
    createdAt: '2025-06-15',
  },
];
