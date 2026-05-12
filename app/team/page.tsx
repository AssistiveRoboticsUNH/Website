import Image from 'next/image';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  email?: string;
}

const principalInvestigators: TeamMember[] = [
  {
    name: 'Momotaz Begum',
    role: 'Associate Professor, Principal Investigator',
    image: '/team/momotaz-begum-new.jpg',
    email: 'momotaz.begum@unh.edu',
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

      <div className="container py-16">
        <h2 className="text-3xl font-bold mb-12">Principal Investigator</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {principalInvestigators.map((member) => (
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
              <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-sm text-gray-700 mb-3">{member.role}</p>
              {member.email && (
                <a href={`mailto:${member.email}`} className="text-blue-700 text-xs hover:underline">
                  {member.email}
                </a>
              )}
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold mb-12">Current Members</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          {currentMembers.map((member) => (
            <div key={member.name} className="text-center">
              <div className="relative w-full aspect-square mb-3 rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 text-sm">{member.name}</h3>
              <p className="text-xs text-gray-700">{member.role}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-12 max-w-3xl">
          <h2>Collaborators</h2>
          <ul className="text-gray-700 mb-6 space-y-2">
            <li>• <strong>Dain LaRoche</strong> – Professor, Kinesiology, UNH</li>
            <li>• <strong>Sajay Arthanat</strong> – Professor, Occupational Therapy, UNH</li>
            <li>• <strong>Jing Wang</strong> – Professor, Nursing, UNH</li>
          </ul>

          <h3 className="text-xl font-bold mb-4">Lab Alumni</h3>
          <ul className="text-gray-700 space-y-2">
            <li>• <strong>Ola Ghattas</strong> – Ph.D. Student (Completed)</li>
            <li>• <strong>Paul Gesel</strong> – PhD 2023, PickNik Robotics</li>
            <li>• <strong>Mostafa Hussein</strong> – PhD 2022, Amazon Robotics</li>
            <li>• <strong>Madison Clark-Turner</strong> – PhD 2021, Charles River Analytics</li>
          </ul>

          <h2 className="mt-12 mb-4">Contact</h2>
          <p className="text-gray-700">
            Kingsbury Hall S 108<br/>
            Email: <a href="mailto:arl@cs.unh.edu" className="text-blue-700 hover:underline">arl@cs.unh.edu</a>
          </p>
        </div>
      </div>
    </>
  );
}
