import { TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';

export type ButtonIconTypeStylesProps = 'PRIMARY' | 'SECONDARY';

type Props = {
    type: ButtonIconTypeStylesProps;
}

export const Container = styled(TouchableOpacity)<Props>`
    width: 56px;
    height: 56px;

    justify-content: center;
    align-items: center;

    margin-left: 12px;
`