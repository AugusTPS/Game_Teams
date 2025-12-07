import { Button } from "@components/Button";
import { Container, Name } from "./styles";
import { ButtonIcon } from "@components/ButtonIcon";
import { UserCheckIcon, UserIcon, X } from "phosphor-react-native";

type Props = {
    name: string;
}

export function PlayerCard({ name }: Props) {
    return (
        <Container>
            <ButtonIcon icon={UserIcon}/>
            <Name>{name}</Name>
            <ButtonIcon icon={X} type="SECONDARY"/>
        </Container>
    )
}