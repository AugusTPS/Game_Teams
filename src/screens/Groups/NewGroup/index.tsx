import { Header } from "@components/Header";
import { Container } from "../styles";
import { Content, Icon } from "./styles";
import { Highlight } from "@components/Highlight";
import { Input } from "@components/Loading/Input";
import { useTheme } from "styled-components/native";
import { Button } from "@components/Button";

export function NewGroup() {
  return (
    <Container>
        <Header showBackButton/>
        <Content>
            <Icon />
            <Highlight 
                title="Nova Turma"
                subtitle="Crie uma nova turma para adicionar pessoas"
            />
            <Input placeholder="Cadastre uma turma" />
            <Button title="Criar" style={{ marginTop: 15 }}/>   
        </Content>
    </Container>
  )
}