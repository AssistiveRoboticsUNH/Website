interface TeamMember {
  name: string;
  role: string;
  email?: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Momotaz Begum',
    role: 'Principal Investigator',
    email: 'momotaz.begum@unh.edu',
  },
  {
    name: 'Riad Ahmed',
    role: 'Doctoral Researcher',
  },
  {
    name: 'Sujosh Nag',
    role: 'Doctoral Researcher',
  },
  {
    name: 'Moniruzzaman Akash',
    role: 'Doctoral Researcher',
  },
  {
    name: 'Mostafa Hussein',
    role: 'Graduate Researcher',
  },
];

export default function Team() {
  return (
    <>
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container-xl">
          <h1 className="text-5xl font-bold mb-4">Our Team</h1>
          <p className="text-xl text-gray-300">Dedicated researchers advancing robot learning</p>
        </div>
      </div>

      <div className="container-xl py-20">
        <div className="text-center mb-12">
          <h2 className="section-heading">Research Team</h2>
          <p className="text-gray-600 text-lg">Led by Dr. Momotaz Begum</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member) => (
            <div key={member.name} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mb-4"></div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-blue-600 font-medium mb-4">{member.role}</p>
              {member.email && (
                <p className="text-gray-600 text-sm">
                  <a href={`mailto:${member.email}`} className="hover:text-blue-600">
                    {member.email}
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 rounded-lg p-8 max-w-3xl mx-auto">
          <h3 className="subsection-heading">Join Our Team</h3>
          <p className="text-gray-700 mb-4">
            We are always looking for passionate researchers and students interested in robotics, learning algorithms, and assistive systems. If you are interested in joining our lab, please contact us at <a href="mailto:arl@cs.unh.edu" className="text-blue-600 hover:text-blue-800">arl@cs.unh.edu</a>.
          </p>
        </div>
      </div>
    </>
  );
}
