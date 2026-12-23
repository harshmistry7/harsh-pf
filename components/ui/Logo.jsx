import Link from "next/link";
import Image from "next/image";



const Logo = () => {
  return (
    <Link href='/'>
      <Image src='/logo.svg' width={54} height={54} preload alt='Harsh Mistry home' />
    </Link>
  )
}

export default Logo
