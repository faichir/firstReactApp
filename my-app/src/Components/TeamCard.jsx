function TeamCard({member}) {
  return (
    <>
      <p>Team Card section</p>
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </>
  );
}

export default TeamCard;
