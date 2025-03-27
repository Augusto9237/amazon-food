import Pdv from "@/app/@pdv/page";
import { ProviderPdv } from "@/providers/provider-pdv";

export default function Page() {
    return (
        <ProviderPdv>
            <Pdv />
        </ProviderPdv>
    )
}
