import Image from 'next/image';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  email?: string;
  links?: {
    website?: string;
    linkedin?: string;
    twitter?: string;
    github?: string;
    scholar?: string;
  };
}

const principalInvestigators: TeamMember[] = [
  {
    name: 'Momotaz Begum',
    role: 'Associate Professor, Principal Investigator',
    image: '/team/momotaz-begum-new.jpg',
    email: 'momotaz.begum@unh.edu',
    links: {
      scholar: 'https://scholar.google.com/citations?user=YP9KtBQAAAAJ&hl=en',
      linkedin: 'https://www.linkedin.com/in/momotaz-begum/',
    },
  },
];

const currentMembers: TeamMember[] = [
  {
    name: 'Noushad Sojib',
    role: 'Ph.D. Student',
    image: '/team/momotaz-begum.jpg',
  },
  {
    name: 'Moniruzzaman Akash',
    role: "Master's Student",
    image: '/team/monir-akash.jpg',
  },
  {
    name: 'Riad Ahmed',
    role: "Master's Student",
    image: '/team/riad-ahmed.jpg',
  },
  {
    name: 'Sujosh Nag',
    role: 'Undergraduate Student',
    image: '/team/sujosh-nag.jpg',
  },
];

export default function Team() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>Team</h1>
        </div>
      </div>

      <div className="relative h-64 md:h-80 w-full bg-gray-100 overflow-hidden">
        <Image
          src="/lab-team.jpg"
          alt="CARL Lab Team"
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="container py-16">
        <section className="mb-20">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-[#1a3a52] mb-4">Leadership</h2>
            <p className="text-lg text-gray-700 max-w-2xl">Meet the principal investigator leading CARL Lab research.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-3xl">
            {principalInvestigators.map((member) => (
              <div key={member.name} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="relative w-full aspect-square bg-gray-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{member.name}</h3>
                  <p className="text-sm text-[#cc0000] font-semibold mb-4">{member.role}</p>
                  <div className="flex flex-wrap gap-3 mb-4">
                    {member.email && (
                      <a href={`mailto:${member.email}`} className="inline-block text-[#2c5aa0] hover:text-[#cc0000] text-xs font-medium transition" title="Email">
                        ✉️
                      </a>
                    )}
                    {member.links?.scholar && (
                      <a href={member.links.scholar} target="_blank" rel="noopener noreferrer" className="inline-block text-[#2c5aa0] hover:text-[#cc0000] text-xs font-medium transition" title="Google Scholar">
                        📊
                      </a>
                    )}
                    {member.links?.linkedin && (
                      <a href={member.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block text-[#2c5aa0] hover:text-[#cc0000] text-xs font-medium transition" title="LinkedIn">
                        💼
                      </a>
                    )}
                    {member.links?.website && (
                      <a href={member.links.website} target="_blank" rel="noopener noreferrer" className="inline-block text-[#2c5aa0] hover:text-[#cc0000] text-xs font-medium transition" title="Website">
                        🌐
                      </a>
                    )}
                    {member.links?.twitter && (
                      <a href={member.links.twitter} target="_blank" rel="noopener noreferrer" className="inline-block text-[#2c5aa0] hover:text-[#cc0000] text-xs font-medium transition" title="X/Twitter">
                        𝕏
                      </a>
                    )}
                    {member.links?.github && (
                      <a href={member.links.github} target="_blank" rel="noopener noreferrer" className="inline-block text-[#2c5aa0] hover:text-[#cc0000] text-xs font-medium transition" title="GitHub">
                        💻
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-gray-600">{member.email}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-[#1a3a52] mb-4">Current Team</h2>
            <p className="text-lg text-gray-700 max-w-2xl">Graduate and undergraduate researchers working on cutting-edge robotics projects.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {currentMembers.map((member) => (
              <div key={member.name} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
                <div className="relative w-full aspect-square bg-gray-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">{member.name}</h3>
                  <p className="text-xs text-gray-600 mb-3">{member.role}</p>
                  <div className="flex gap-2">
                    {member.email && (
                      <a href={`mailto:${member.email}`} className="text-[#2c5aa0] hover:text-[#cc0000] text-sm transition" title="Email">
                        ✉️
                      </a>
                    )}
                    {member.links?.scholar && (
                      <a href={member.links.scholar} target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000] text-sm transition" title="Google Scholar">
                        📊
                      </a>
                    )}
                    {member.links?.linkedin && (
                      <a href={member.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000] text-sm transition" title="LinkedIn">
                        💼
                      </a>
                    )}
                    {member.links?.website && (
                      <a href={member.links.website} target="_blank" rel="noopener noreferrer" className="text-[#2c5aa0] hover:text-[#cc0000] text-sm transition" title="Website">
                        🌐
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-[#1a3a52] mb-6">Collaborators</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-[#1a3a52] mb-3 flex items-center gap-2">
                <span className="text-[#cc0000] text-xl">→</span>
                Dain LaRoche
              </h3>
              <p className="text-sm text-gray-700">Professor, Kinesiology Department</p>
              <p className="text-xs text-gray-600 mt-1">University of New Hampshire</p>
            </div>
            <div>
              <h3 className="font-bold text-[#1a3a52] mb-3 flex items-center gap-2">
                <span className="text-[#cc0000] text-xl">→</span>
                Sajay Arthanat
              </h3>
              <p className="text-sm text-gray-700">Professor, Occupational Therapy</p>
              <p className="text-xs text-gray-600 mt-1">University of New Hampshire</p>
            </div>
            <div>
              <h3 className="font-bold text-[#1a3a52] mb-3 flex items-center gap-2">
                <span className="text-[#cc0000] text-xl">→</span>
                Jing Wang
              </h3>
              <p className="text-sm text-gray-700">Professor, Nursing Department</p>
              <p className="text-xs text-gray-600 mt-1">University of New Hampshire</p>
            </div>
          </div>
        </section>

        <section className="border-t-2 border-[#cc0000] pt-12">
          <h2 className="text-3xl font-bold text-[#1a3a52] mb-8">Lab Alumni</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
            <div>
              <h3 className="font-semibold text-[#1a3a52] mb-4 text-lg">PhD Graduates</h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-[#cc0000] font-bold">→</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Paul Gesel</p>
                    <p className="text-xs text-gray-600">PhD 2023, PickNik Robotics</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#cc0000] font-bold">→</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Mostafa Hussein</p>
                    <p className="text-xs text-gray-600">PhD 2022, Amazon Robotics</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#cc0000] font-bold">→</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Madison Clark-Turner</p>
                    <p className="text-xs text-gray-600">PhD 2021, Charles River Analytics</p>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-[#1a3a52] mb-4 text-lg">Current PhD Students</h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-[#cc0000] font-bold">→</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Ola Ghattas</p>
                    <p className="text-xs text-gray-600">PhD Student</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-lg shadow-lg p-8 mt-16">
          <h2 className="text-3xl font-bold text-[#1a3a52] mb-6">Contact CARL Lab</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-semibold text-[#1a3a52] mb-4">Physical Address</h3>
              <p className="text-gray-700">
                Kingsbury Hall, Room S 108<br/>
                Department of Computer Science<br/>
                University of New Hampshire<br/>
                Durham, NH 03824
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-[#1a3a52] mb-4">Email</h3>
              <p className="text-gray-700 mb-4">
                General Inquiries:<br/>
                <a href="mailto:carl@cs.unh.edu" className="text-[#2c5aa0] hover:text-[#cc0000] font-semibold">carl@cs.unh.edu</a>
              </p>
              <p className="text-gray-700">
                PI Contact:<br/>
                <a href="mailto:momotaz.begum@unh.edu" className="text-[#2c5aa0] hover:text-[#cc0000] font-semibold">momotaz.begum@unh.edu</a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
