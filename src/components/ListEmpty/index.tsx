import { Container } from "../Loading/styles";
import { Message } from "./styles";

type Props = {
    message: string;
}

export function ListEmpy({ message }: Props){
    return(
        <Container>
            <Message>
                
            </Message>
        </Container>
    )
}