import { StyleSheet, Text, View } from "react-native";
import { Header } from "@components/Header";
import { Container, Title } from "./styles";
import { Highlight } from "@components/Highlight";
import { GroupCard } from "@components/GroupCard";
import { useState } from "react";
import { FlatList } from "react-native";
import { ListEmpy } from "@components/Loading/ListEmpty";

export function Groups() {
    const [groups, setGroups] = useState([])
    
    return (
        <Container>
            <Header />
            <Highlight title="Turma" subtitle="Jogue com a sua turma" />
            <FlatList 
                data={groups}
                keyExtractor={item => item}
                renderItem={({ item }) => (
                <GroupCard title={item} />
            )}
            ListEmptyComponent={() => (
                <ListEmpy message="Cadastre a primeira turma"/>
            )}
            />
            <Button title="Criar nova turma"/>
        </Container>
    )
}