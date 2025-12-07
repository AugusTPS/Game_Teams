import { TouchableOpacity } from "react-native";
import styled from "styled-components/native";

export type ButtonStylesProps = 'PRIMARY' | 'SECONDARY';

type Props = {
    type: ButtonStylesProps;
}

export const Container = styled.View(TouchableOpacity)<Props>`
    flex: 1;

    min-height: 56px;
    max-heigh: 56px;

    background-color: ${({ theme, type }) => 
        type === 'PRIMARY' ? theme.COLORS.GREEN_700 : theme.COLORS.RED_DARK
};

    border-radius: 7px;

    justify-content: center;
    align-items: center;
`
export const Title = styled.Text`
    font-size: ${({ theme }) => theme.FONT_SIZE.MD}px;
    font-family: ${({ theme }) => theme.FONT_FAMILY.BOLD};
    color: ${({ theme }) => theme.COLORS.WHITE};
`