import TeamCard from "./TeamCard";

function TeamList( {teamMembers} ) {
  return (
    <>
      <p>Header Section</p>
      {teamMembers.map((member) => (
        <TeamCard key={member.id} member={member} />
      ))}
    </>
  );
}

export default TeamList;
