export const resourceConfigs = {
  skills: {
    endpoint: 'skills', title: 'Skills', subtitle: 'Manage grouped technical skills and 3D orbit proficiency levels.', singular: 'Skill',
    columns: [{ key: 'name', label: 'Skill' }, { key: 'group', label: 'Group' }, { key: 'level', label: 'Level', render: (item) => `${item.level}%` }],
    fields: [
      { name: 'name', label: 'Skill Name', required: true },
      { name: 'group', label: 'Group', type: 'select', defaultValue: 'Frontend', options: ['Languages', 'Frontend', 'Backend', 'Databases', 'Tools', 'Core Concepts'] },
      { name: 'level', label: 'Proficiency (0-100)', type: 'number', min: 0, max: 100, defaultValue: 80 },
      { name: 'iconKey', label: 'Icon Key', defaultValue: 'code' },
      { name: 'color', label: 'Accent Hex Color', type: 'color', defaultValue: '#2563EB' },
    ],
  },
  education: {
    endpoint: 'education', title: 'Education', subtitle: 'Manage academic degrees, institutions, and grades.', singular: 'Education',
    columns: [{ key: 'institution', label: 'Institution' }, { key: 'degree', label: 'Degree' }, { key: 'grade', label: 'Grade' }],
    fields: [
      { name: 'institution', label: 'Institution', required: true }, { name: 'degree', label: 'Degree', required: true },
      { name: 'field', label: 'Field of Study' }, { name: 'location', label: 'Location' },
      { name: 'startDate', label: 'Start Date', required: true }, { name: 'endDate', label: 'End Date', required: true },
      { name: 'grade', label: 'CGPA / Grade' }, { name: 'description', label: 'Description', type: 'textarea', rows: 3 },
    ],
  },
  experience: {
    endpoint: 'experience', title: 'Experience, Training & Positions', subtitle: 'Manage internships, CINS club roles, and trainings.', singular: 'Entry',
    columns: [{ key: 'role', label: 'Role' }, { key: 'organization', label: 'Organization' }, { key: 'type', label: 'Type' }],
    fields: [
      { name: 'role', label: 'Role / Position', required: true }, { name: 'organization', label: 'Organization', required: true },
      { name: 'type', label: 'Type', type: 'select', defaultValue: 'Experience', options: ['Experience', 'Training', 'Position'] },
      { name: 'location', label: 'Location' }, { name: 'startDate', label: 'Start Date', required: true }, { name: 'endDate', label: 'End Date', defaultValue: 'Present' },
      { name: 'current', label: 'Current Role', type: 'checkbox', checkboxLabel: 'Currently active here', defaultValue: false },
      { name: 'highlights', label: 'Highlights (one per line)', type: 'lines', rows: 4 },
    ],
  },
  achievements: {
    endpoint: 'achievements', title: 'Achievements & Hackathons', subtitle: 'Manage hackathons, competitions, and security badges.', singular: 'Achievement',
    columns: [{ key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'date', label: 'Date' }],
    fields: [
      { name: 'title', label: 'Title', required: true },
      { name: 'category', label: 'Category', type: 'select', defaultValue: 'Hackathon', options: ['Hackathon', 'Competition', 'Badge', 'Club', 'Other'] },
      { name: 'issuer', label: 'Issuer / Event' }, { name: 'date', label: 'Date' },
      { name: 'description', label: 'Description', type: 'textarea', rows: 3 }, { name: 'link', label: 'Reference URL' },
    ],
  },
  certificates: {
    endpoint: 'certificates', title: 'Certificates', subtitle: 'Manage verified credentials and certificate images.', singular: 'Certificate',
    columns: [{ key: 'title', label: 'Title' }, { key: 'issuer', label: 'Issuer' }, { key: 'issueDate', label: 'Date' }],
    fields: [
      { name: 'title', label: 'Certificate Title', required: true }, { name: 'issuer', label: 'Issuing Organization', required: true },
      { name: 'issueDate', label: 'Issue Date' }, { name: 'credentialId', label: 'Credential ID' }, { name: 'credentialUrl', label: 'Verification URL' },
      { name: 'imageUrl', label: 'Certificate Image', type: 'image', publicIdField: 'imagePublicId' },
    ],
  },
  posts: {
    endpoint: 'posts', title: 'Blog Posts & Notes', subtitle: 'Write technical articles and engineering notes.', singular: 'Post',
    columns: [{ key: 'title', label: 'Title' }, { key: 'status', label: 'Status' }, { key: 'readingTime', label: 'Read Time' }],
    fields: [
      { name: 'title', label: 'Post Title', required: true }, { name: 'slug', label: 'URL Slug' },
      { name: 'excerpt', label: 'Excerpt', type: 'textarea', rows: 2, required: true },
      { name: 'content', label: 'Content (Markdown / Rich Text)', type: 'textarea', rows: 8, required: true },
      { name: 'tags', label: 'Tags (comma-separated)', type: 'tags' }, { name: 'readingTime', label: 'Reading Time', defaultValue: '4 min read' },
      { name: 'status', label: 'Status', type: 'select', defaultValue: 'published', options: ['published', 'draft'] },
      { name: 'coverImageUrl', label: 'Cover Image', type: 'image', publicIdField: 'coverImagePublicId' },
    ],
  },
  testimonials: {
    endpoint: 'testimonials', title: 'Testimonials', subtitle: 'Manage mentor, teammate, and client endorsements.', singular: 'Testimonial',
    columns: [{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }, { key: 'organization', label: 'Organization' }],
    fields: [
      { name: 'name', label: 'Person Name', required: true }, { name: 'role', label: 'Role / Title', required: true },
      { name: 'organization', label: 'Organization' }, { name: 'quote', label: 'Quote', type: 'textarea', rows: 4, required: true },
      { name: 'avatarUrl', label: 'Avatar Photo', type: 'image', publicIdField: 'avatarPublicId' },
    ],
  },
};
