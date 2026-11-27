import { PEOPLE } from './data'
import { useAccount } from './account'
export function usePeople(){const user=useAccount(s=>s.user),directory=useAccount(s=>s.directory);return user?directory:PEOPLE}
