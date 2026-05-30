import { Login } from './login.js'

export default async function LoginPage({ searchParams }) {
  const { magicLink } = await searchParams;
  return <Login isPasswordLogin={magicLink !== 'yes'} />;
}
