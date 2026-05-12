import Image from 'next/image';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  email?: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Momotaz Begum',
    role: 'Principal Investigator',
    image: '/team/momotaz-begum.jpg',
    email: 'momotaz.begum@unh.edu',
  },
  {
    name: 'Riad Ahmed',
    role: 'Doctoral Researcher',
    image: '/team/riad-ahmed.jpg',
  },
  {
    name: 'Sujosh Nag',
    role: 'Doctoral Researcher',
    image: '/team/sujosh-nag.jpg',
  },
  {
    name: 'Moniruzzaman Akash',
    role: 'Doctoral Researcher',
    image: '/team/monir-akash.jpg',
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

      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member) => (
            <div key={member.name} className="text-center">
              <div className="relative w-full aspect-square mb-4 rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-sm text-gray-700 mb-2">{member.role}</p>
              {member.email && (
                <a href={`mailto:${member.email}`} className="text-blue-700 text-sm hover:underline">
                  {member.email}
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-12 max-w-3xl">
          <h2>Open Positions</h2>
          <p>
            We are recruiting motivated researchers interested in robotics, learning algorithms, and assistive systems. Contact <a href="mailto:arl@cs.unh.edu" className="text-blue-700 hover:underline">arl@cs.unh.edu</a> for opportunities.
          </p>
        </div>
      </div>
    </>
  );
}
