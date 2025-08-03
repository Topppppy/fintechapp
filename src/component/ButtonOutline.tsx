import React from 'react';
import { Pressable, Text, View } from 'react-native';

interface ButtonOutlineProps {
  title: any;
  action?: () => void;
  children?: React.ReactNode;
}

const ButtonOutLine: React.FC<ButtonOutlineProps> = ({ title, action, children }) => {
  return (
    <Pressable
      className="border-2 border-neutral-400 rounded-lg justify-center items-center py-4 flex-row space-x-3"
      onPress={action}
    >
      {children && <View>{children}</View>}
      <Text className="text-neutral-400 font-bold text-lg">{title}</Text>
    </Pressable>
  );
};

export default ButtonOutLine;
