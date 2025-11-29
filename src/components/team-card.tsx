
import { Box, Text, Icon } from "zmp-ui";

interface TeamCardProps {
    name: string;
    role: string;
    image: string;
}

export default function TeamCard({ name, role, image }: TeamCardProps) {
    return (
        <Box className="flex flex-col items-center p-3 bg-white rounded-lg shadow-md">
            <img src={image} alt={name} className="w-24 h-24 object-cover rounded-full mb-3" />
            <Text.Title size="small" className="font-bold text-gray-800">
                {name}
            </Text.Title>
            <Text size="xSmall" className="text-gray-500 mb-2">
                {role}
            </Text>
            {/* <div className="flex space-x-3 text-gray-500">
                <Icon icon="zi-facebook" size={20} />
                <Icon icon="zi-linkedin" size={20} />
            </div> */}
        </Box>
    );
}