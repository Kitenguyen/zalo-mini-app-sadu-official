import React, { useState, useRef } from 'react';
import { openPhone } from "zmp-sdk/apis";
import { Icon } from "zmp-ui";

const YOUR_PHONE_NUMBER = "19008952"; // THAY SỐ ĐIỆN THOẠI CỦA BẠN VÀO ĐÂY
const BUTTON_SIZE = 56; // Kích thước nút (w-12 h-12 ~ 48px, nhưng dùng 56 cho an toàn)
const INITIAL_RIGHT = 20;
const INITIAL_BOTTOM = 150;
const CLICK_TOLERANCE = 5; // Khoảng cách tối đa (pixels) để coi là một cú click, không phải kéo

// Tính toán vị trí khởi tạo
const initialX = window.innerWidth - BUTTON_SIZE - INITIAL_RIGHT;
const initialY = window.innerHeight - BUTTON_SIZE - INITIAL_BOTTOM;

const FloatingCallButton = () => {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const offset = useRef({ x: 0, y: 0 });
  const startPos = useRef({ x: 0, y: 0 }); // Lưu vị trí bắt đầu chạm để phân biệt Click/Drag


  // Hàm xử lý gọi điện (chỉ gọi khi là CLICK/TAP, không phải kéo)
  const handleCall = () => {
    // Nếu nút không trong trạng thái kéo, thực hiện gọi điện
    if (!isDragging) {
      openPhone({
        phoneNumber: YOUR_PHONE_NUMBER,
      });
    }
  };


  // --- XỬ LÝ SỰ KIỆN KÉO/CHẠM ---

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    
    const touch = e.touches[0];
    
    // Lưu lại vị trí bắt đầu
    startPos.current = { x: touch.clientX, y: touch.clientY };

    // Tính toán offset (khoảng cách từ điểm chạm đến góc trên bên trái của nút)
    offset.current = {
      x: touch.clientX - position.x,
      y: touch.clientY - position.y,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!e.touches || e.touches.length === 0) return;
    
    const touch = e.touches[0];
    
    // 1. Kiểm tra xem có đang thực sự kéo không (vượt ngưỡng CLICK_TOLERANCE)
    const dx = Math.abs(touch.clientX - startPos.current.x);
    const dy = Math.abs(touch.clientY - startPos.current.y);
    if (dx > CLICK_TOLERANCE || dy > CLICK_TOLERANCE) {
        setIsDragging(true); // Chỉ đặt dragging thành true sau khi đã di chuyển đủ xa
    }
    
    if (!isDragging) return;
    
    e.preventDefault(); // Ngăn cuộn trang
    
    // 2. Tính toán vị trí mới
    const newX = touch.clientX - offset.current.x;
    const newY = touch.clientY - offset.current.y;
    
    // 3. Giới hạn trong phạm vi Viewport
    const maxX = window.innerWidth - BUTTON_SIZE;
    const maxY = window.innerHeight - BUTTON_SIZE - 60; // Trừ thêm khoảng cách cho thanh footer ZMP/Zalo
    const minX = 0;
    const minY = 0;

    setPosition({
      x: Math.min(Math.max(newX, minX), maxX),
      y: Math.min(Math.max(newY, minY), maxY),
    });
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isDragging) {
        // Nếu đã kéo, reset dragging và KHÔNG gọi điện
        setIsDragging(false);
    } else {
        // Nếu không kéo (là click), thực hiện gọi điện
        handleCall();
    }
  };


  return (
    <div
      // ⚠️ CSS: Dùng position: fixed và style inline cho vị trí
      className="fixed z-50 flex items-center justify-center cursor-pointer group"
      style={{
        left: position.x,
        top: position.y,
        touchAction: 'none', // Vô hiệu hóa hành vi cuộn mặc định
        transition: isDragging ? 'none' : 'top 0.3s ease-out, left 0.3s ease-out', // Hiệu ứng thả mượt
      }}
      // ⚠️ Xử lý sự kiện kéo/chạm
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Vòng tròn lan tỏa (Ping effect) */}
      <div className="absolute w-full h-full bg-red-300 rounded-full opacity-75 animate-phone-ping"></div>
      
      {/* Vòng tròn chính */}
      <div 
        className="relative flex items-center justify-center pb-1 w-12 h-12 bg-red-400 rounded-full shadow-lg border-2 border-white transform transition-transform duration-300 active:scale-105"
        // Thêm màu đậm hơn (bg-red-500) để nổi bật hơn
      >
        {/* Icon điện thoại rung rung */}
        <Icon icon="zi-call" className="text-white text-3xl animate-phone-shake" /> 
      </div>
    </div>
  );
};

export default FloatingCallButton;