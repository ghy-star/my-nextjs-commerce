import { addressesAction } from "@/actions/addresses";
import { authAction } from "@/actions/users";
import Account from "@/components/Account";
import NotAccount from "@/components/NotAccount";


export default async function Page() {
    const auth = await authAction()
    const addresses = await addressesAction(auth.data?.userid)
    return <>
        {auth.status === 200 && auth.data ? <Account authData={auth.data} addressesData={addresses.data}/> : <NotAccount/>}
    </>;
}
