import { Header } from "@components/Header";
import { Container } from "./styles";
import { Highlight } from "@components/Highlight";
import { ButtonIcon } from "@components/ButtonIcon";
import { PlusIcon } from "phosphor-react-native";

export function Players() {
  return (
    <Container>
      <Header showBackButton />
      <Highlight 
        title="Nome da turma"
        subtitle="Adicione a galera e separe os times"
      />
      <Input placeholder="Nome do participante" />
      <ButtonIcon icon={PlusIcon}/>
    </Container>
  )
}