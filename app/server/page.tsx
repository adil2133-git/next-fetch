export async function getServerSideProps() {
  const data = await fetch("https://api.example.com/users")
  const users = await data.json() 

  return {
    props: { users }
  }
}