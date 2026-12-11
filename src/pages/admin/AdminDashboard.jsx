import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Briefcase,
  Eye,
  FolderOpen,
  GraduationCap,
  PenLine,
  Settings,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { AdminCard, AdminPageHeader } from '../../components/admin/AdminPrimitives';

function AdminDashboard() {
  const { data } = useData();

  const projectsCount = data?.projects?.length || 0;
  const blogCount = data?.blog?.length || 0;
  const experienceCount = data?.experience?.length || 0;
  const profileViews = data?.stats?.views ?? 1248;

  const stats = [
    { label: 'Profile Views', value: profileViews.toLocaleString(), icon: Eye },
    { label: 'Total Projects', value: projectsCount, icon: FolderOpen },
    { label: 'Blog Posts', value: blogCount, icon: PenLine },
    {
      label: 'Experience',
      value: `${experienceCount} ${experienceCount === 1 ? 'entry' : 'entries'}`,
      icon: Briefcase,
    },
  ];

  const quickLinks = [
    {
      name: 'Hero & Bio',
      desc: 'Edit landing headline, roles, and resume',
      path: '/admin/hero',
      icon: Sparkles,
    },
    {
      name: 'Experience',
      desc: 'Manage internships and work history',
      path: '/admin/experience',
      icon: Briefcase,
    },
    {
      name: 'Projects',
      desc: 'Manage featured builds and links',
      path: '/admin/projects',
      icon: FolderOpen,
    },
    {
      name: 'Blog Posts',
      desc: 'Manage technical writing and articles',
      path: '/admin/blog',
      icon: PenLine,
    },
    {
      name: 'General Settings',
      desc: 'About bio, contact info, and socials',
      path: '/admin/general',
      icon: Settings,
    },
    {
      name: 'Stack & Tools',
      desc: 'Organize tech stack categories and icons',
      path: '/admin/skills',
      icon: Wrench,
    },
    {
      name: 'Education & Certs',
      desc: 'Degrees and certifications',
      path: '/admin/education',
      icon: GraduationCap,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-700">
      <AdminPageHeader
        tag="OVERVIEW"
        title="Dashboard Overview"
        description="Manage all portfolio sections synced with your Firebase backend."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <AdminCard key={stat.label} dashed>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted mb-2">
                    {stat.label}
                  </p>
                  <h3 className="font-mono text-2xl font-bold text-fg">
                    {stat.value}
                  </h3>
                </div>
                <div className="w-9 h-9 rounded-lg border border-border bg-bg flex items-center justify-center text-accent shrink-0">
                  <Icon size={16} />
                </div>
              </div>
            </AdminCard>
          );
        })}
      </div>

      <h2 className="font-mono text-sm uppercase tracking-widest text-muted mb-5">
        Quick Management
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.name}
              to={link.path}
              className="group border border-border bg-surface/40 p-5 hover:border-accent transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg border border-border bg-bg flex items-center justify-center text-muted group-hover:text-accent transition-colors">
                  <Icon size={16} />
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-dim group-hover:text-accent transition-colors"
                />
              </div>
              <h3 className="font-mono text-base font-bold text-fg mb-1">
                {link.name}
              </h3>
              <p className="text-sm text-muted">{link.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default AdminDashboard;
