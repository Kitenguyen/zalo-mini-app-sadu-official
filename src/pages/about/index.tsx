import React from 'react';
import { Box, Text } from "zmp-ui";
import IntroStore from "@/components/intro-store"; // Component Giới thiệu chung đã có
import TeamCard from "@/components/team-card"; // Component Nhà sáng lập (Helper)
import Section from "@/components/section"; // Component Section (Helper)


// Dữ liệu Nhà sáng lập (Lấy từ ảnh mẫu)
const FOUNDERS_DATA = [
    { name: "Phan Trung Kiên", role: "Founder & CEO", image: "https://static.wixstatic.com/media/77cd0b_89f8beb3551f4d69848d24a15e4ba386~mv2.jpg/v1/fill/w_443,h_431,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/dgm_nttt_cagaileosadu-mb-banner-1_edited_edited.jpg" },
    { name: "Lê Đình Bình", role: "CEO", image: "https://static.wixstatic.com/media/77cd0b_3dc226b93827435a8bc661c71e127a3d~mv2.jpg/v1/fill/w_443,h_431,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_4138_edited.jpg" },
    { name: "Kim Oanh", role: "Kế toán", image: "https://static.wixstatic.com/media/77cd0b_34abe0a736a147788f382759a845c130~mv2.jpg/v1/crop/x_1122,y_285,w_1258,h_1225/fill/w_443,h_431,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c%20oanh.jpg" },
];

// Dữ liệu Báo chí (Lấy từ ảnh mẫu)
const PRESS_LOGOS = [
    "https://static.wixstatic.com/media/77cd0b_3aaefae67fe44488ae5df4c34233ee8d~mv2.png/v1/fill/w_179,h_39,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Dan_tri_logo.png",
    "https://static.wixstatic.com/media/77cd0b_cdbef92baad74b1ab4eebf1d143b4dc7~mv2.png/v1/fill/w_179,h_92,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Vietnamnet-Logo.png",
    "https://static.wixstatic.com/media/77cd0b_61e11df1f8aa45f8bda4eb03c871744b~mv2.png/v1/fill/w_78,h_78,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/h%C3%A0%20N%C3%B4i.png",
    "https://static.wixstatic.com/media/77cd0b_3a03c94d01184e709cd5345a7068fa84~mv2.png/v1/crop/x_50,y_0,w_605,h_360/fill/w_168,h_100,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/vtv.png",
    "https://static.wixstatic.com/media/77cd0b_2152298113ae4fb39ed94174a5039e0a~mv2.png/v1/fill/w_175,h_78,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Vovlogo_(pre-2020).png"
];


export default function AboutPage() {
    return (
        <div className="w-full h-full flex flex-col bg-background">
            <div className="flex-1 overflow-y-auto">

                {/* --- KHỐI 1: GIỚI THIỆU CHUNG & SỨ MỆNH --- */}
                {/* ⚠️ Sử dụng component đã được bạn xác nhận */}
                <IntroStore />
                <div className="h-2 w-full bg-background"></div>

                {/* --- KHỐI 2: NHÀ SÁNG LẬP --- */}

                

                <Section title="NHÀ SÁNG LẬP" className="bg-white">
                    <Box className="grid grid-cols-3 gap-3 p-4">
                        {FOUNDERS_DATA.map((founder, index) => (
                            <TeamCard key={index} {...founder} />
                        ))}
                    </Box>
                </Section>
                <div className="h-2 w-full bg-background"></div>

                {/* --- KHỐI 3: BÁO CHÍ NÓI VỀ CHÚNG TÔI --- */}
                <Section title="Báo chí nói về chúng tôi" className="bg-white">
                    <Box className="flex flex-wrap justify-around items-center p-4 gap-4">
                        {PRESS_LOGOS.map((logo, index) => (
                            <img
                                key={index}
                                src={logo}
                                alt={`Press Logo ${index + 1}`}
                                className="w-20 h-10 object-contain opacity-75 hover:opacity-100 transition-opacity"
                            />
                        ))}
                    </Box>
                </Section>
                <div className="h-2 w-full bg-background"></div>

                {/* --- KHỐI 4: THÔNG TIN LIÊN HỆ --- */}
                <Section title="Thông tin liên hệ" className="bg-white">
                    <Box className="p-4 pt-2 text-sm text-gray-700 space-y-2">
                        <p className="flex items-center space-x-2">
                            <i className="zi-call text-primary"></i>
                            <Text size="small">Hotline: 19008952</Text>
                        </p>
                        <p className="flex items-center space-x-2">
                            <i className="zi-mail text-primary"></i>
                            <Text size="small">Gmail: nongnghiepcncthanglong@gmail.com</Text>
                        </p>
                        <p className="flex items-center space-x-2">
                            <i className="zi-location-solid text-primary"></i>
                            <Text size="small">Địa chỉ: Đoàn Kết, Đại Yên, Chương Mỹ, Hà Nội</Text>
                        </p>
                    </Box>
                </Section>

            </div>
        </div>
    );
}