'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

// Google Form configuration
const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSeEW6Ak9A241MU2BH12UDuuT-b7h1Bda5DTl1zMAtjj_IrY-Q/formResponse';

const FORM_FIELDS = {
  buildingType: 'entry.166838094',
  parkingType: 'entry.157676314',
  parkingSpaces: 'entry.1146837631',
  applicantRole: 'entry.1231502838',
  currentManagement: 'entry.1710484636',
  interestType: 'entry.2138764347',
  sharingOpinion: 'entry.1667188721',
  address: 'entry.1507992812',
  name: 'entry.1097600620',
  email: 'entry.799638401',
  phone: 'entry.8654625',
  callTime: 'entry.687434165',
  privacyAgree: 'entry.1465179316',
};

// Form options
const BUILDING_TYPES = ['소규모공동주택(빌라/다세대)', '오피스텔', '상가/근린시설', '주상복합', '기타'];
const PARKING_TYPES = ['지상', '지하', '복합', '기계식'];
const PARKING_SPACES = ['5면 이하', '6~10면', '11~15면', '16~20면', '21면 이상'];
const APPLICANT_ROLES = ['건물주', '입주민대표', '관리인/관리회사', '기타'];
const INTEREST_TYPES = ['수익구독형(구독료 월5만원/수익분배)', '공유형(카킹구독 월10만원/수익100%)', '구매형(차단기 구매/수익100%)', '미결정'];
const SHARING_OPINIONS = ['관심있음', '관심없음', '잘모르겠음'];
const CALL_TIMES = ['오전', '오후', '저녁', '무관'];

export default function InquiryPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    buildingType: '',
    parkingType: '',
    parkingSpaces: '',
    applicantRole: '',
    currentManagement: '',
    interestType: '',
    sharingOpinion: '',
    address: '',
    name: '',
    email: '',
    phone: '',
    callTime: '',
    privacyAgree: false,
  });

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.privacyAgree) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }

    setIsSubmitting(true);

    try {
      const formBody = new URLSearchParams();
      formBody.append(FORM_FIELDS.buildingType, formData.buildingType);
      formBody.append(FORM_FIELDS.parkingType, formData.parkingType);
      formBody.append(FORM_FIELDS.parkingSpaces, formData.parkingSpaces);
      formBody.append(FORM_FIELDS.applicantRole, formData.applicantRole);
      formBody.append(FORM_FIELDS.currentManagement, formData.currentManagement);
      formBody.append(FORM_FIELDS.interestType, formData.interestType);
      formBody.append(FORM_FIELDS.sharingOpinion, formData.sharingOpinion);
      formBody.append(FORM_FIELDS.address, formData.address);
      formBody.append(FORM_FIELDS.name, formData.name);
      formBody.append(FORM_FIELDS.email, formData.email);
      formBody.append(FORM_FIELDS.phone, formData.phone);
      formBody.append(FORM_FIELDS.callTime, formData.callTime);
      formBody.append(FORM_FIELDS.privacyAgree, formData.privacyAgree ? '동의함' : '');

      await fetch(GOOGLE_FORM_ACTION, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error('Form submission error:', error);
      alert('제출 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <>
        <Header />
        <main style={{ paddingTop: '78px' }}>
          <section className="py-16 md:py-24 bg-[#f8f8f8] min-h-[60vh] flex items-center justify-center">
            <div className="max-w-lg mx-auto px-4 text-center">
              <div className="bg-white rounded-lg p-8 md:p-12 shadow-lg">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#333] mb-4">
                  상담 신청이 완료되었습니다
                </h2>
                <p className="text-gray-600 mb-8">
                  빠른 시일 내에 연락드리겠습니다.<br />
                  감사합니다.
                </p>
                <a
                  href="/"
                  className="inline-block px-8 py-3 bg-[#9575f4] text-white font-bold rounded-lg hover:bg-[#7c5ce0] transition-colors"
                >
                  홈으로 돌아가기
                </a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main style={{ paddingTop: '78px' }}>
        <section className="py-8 md:py-16 bg-[#f8f8f8]">
          <div className="max-w-[580px] mx-auto px-4">
            {/* Form Header */}
            <div className="bg-[#2969B0] text-white text-center py-6 md:py-8 rounded-t-lg">
              <h1 className="text-xl md:text-2xl font-bold mb-2">카킹 상담 신청서</h1>
              <p className="text-sm md:text-base opacity-90">AI 스마트 공유주차 플랫폼</p>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="bg-white rounded-b-lg shadow-lg p-6 md:p-10">
              {/* 1. 건물유형 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  1. 건물유형은 무엇인가요? <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {BUILDING_TYPES.map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="buildingType"
                        value={type}
                        checked={formData.buildingType === type}
                        onChange={(e) => handleChange('buildingType', e.target.value)}
                        className="w-4 h-4 text-[#9575f4] focus:ring-[#9575f4]"
                        required
                      />
                      <span className="text-[#333]">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 2. 주차장 형태 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  2. 주차장 형태를 알려주세요 <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {PARKING_TYPES.map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="parkingType"
                        value={type}
                        checked={formData.parkingType === type}
                        onChange={(e) => handleChange('parkingType', e.target.value)}
                        className="w-4 h-4 text-[#9575f4] focus:ring-[#9575f4]"
                        required
                      />
                      <span className="text-[#333]">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 3. 주차장 면수 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  3. 주차장 면수는 몇 면인가요? <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {PARKING_SPACES.map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="parkingSpaces"
                        value={type}
                        checked={formData.parkingSpaces === type}
                        onChange={(e) => handleChange('parkingSpaces', e.target.value)}
                        className="w-4 h-4 text-[#9575f4] focus:ring-[#9575f4]"
                        required
                      />
                      <span className="text-[#333]">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 4. 상담 신청자 직책 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  4. 상담 신청자 직책은 무엇인가요? <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {APPLICANT_ROLES.map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="applicantRole"
                        value={type}
                        checked={formData.applicantRole === type}
                        onChange={(e) => handleChange('applicantRole', e.target.value)}
                        className="w-4 h-4 text-[#9575f4] focus:ring-[#9575f4]"
                        required
                      />
                      <span className="text-[#333]">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 5. 현재 주차 관리 방식 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  5. 현재 주차 관리 방식은 무엇인가요? <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.currentManagement}
                  onChange={(e) => handleChange('currentManagement', e.target.value)}
                  placeholder="예: 차단기 없음, 리모컨 차단기 사용 등"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9575f4] focus:border-transparent"
                  required
                />
              </div>

              {/* 6. 관심있는 방식 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  6. 가장 관심있는 방식은 무엇인가요? <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {INTEREST_TYPES.map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="interestType"
                        value={type}
                        checked={formData.interestType === type}
                        onChange={(e) => handleChange('interestType', e.target.value)}
                        className="w-4 h-4 text-[#9575f4] focus:ring-[#9575f4]"
                        required
                      />
                      <span className="text-[#333]">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 7. 빈시간대 공유주차 의견 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  7. 빈시간대 공유주차에 대한 생각은? <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {SHARING_OPINIONS.map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="sharingOpinion"
                        value={type}
                        checked={formData.sharingOpinion === type}
                        onChange={(e) => handleChange('sharingOpinion', e.target.value)}
                        className="w-4 h-4 text-[#9575f4] focus:ring-[#9575f4]"
                        required
                      />
                      <span className="text-[#333]">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 8. 설치건물 주소 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  8. 설치건물의 주소를 알려주세요 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="예: 서울시 강남구 테헤란로 123"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9575f4] focus:border-transparent"
                  required
                />
              </div>

              {/* 9. 신청자 성명 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  9. 신청자 성명 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="이름을 입력하세요"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9575f4] focus:border-transparent"
                  required
                />
              </div>

              {/* 10. 이메일 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  10. 이메일 주소 <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="example@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9575f4] focus:border-transparent"
                  required
                />
              </div>

              {/* 11. 휴대폰 번호 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  11. 휴대폰 번호 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="010-0000-0000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9575f4] focus:border-transparent"
                  required
                />
              </div>

              {/* 12. 통화 가능 시간대 */}
              <div className="mb-8">
                <label className="block text-[#333] font-bold mb-3">
                  12. 통화 가능한 시간대 <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {CALL_TIMES.map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="callTime"
                        value={type}
                        checked={formData.callTime === type}
                        onChange={(e) => handleChange('callTime', e.target.value)}
                        className="w-4 h-4 text-[#9575f4] focus:ring-[#9575f4]"
                        required
                      />
                      <span className="text-[#333]">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 개인정보 동의 */}
              <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold text-[#333] mb-3">개인정보 수집 및 이용 동의</h3>
                <div className="text-sm text-gray-600 mb-4 max-h-32 overflow-y-auto p-3 bg-white border rounded">
                  <p className="mb-2"><strong>수집목적:</strong> 상담 신청 및 연락</p>
                  <p className="mb-2"><strong>수집항목:</strong> 성명, 연락처, 이메일, 주소</p>
                  <p className="mb-2"><strong>보유기간:</strong> 상담 완료 후 1년</p>
                  <p>* 개인정보 수집 및 이용에 동의하지 않을 권리가 있으며, 동의를 거부할 경우 상담 신청이 제한됩니다.</p>
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.privacyAgree}
                    onChange={(e) => handleChange('privacyAgree', e.target.checked)}
                    className="w-5 h-5 text-[#9575f4] focus:ring-[#9575f4] rounded"
                    required
                  />
                  <span className="text-[#333] font-medium">
                    개인정보 수집 및 이용에 동의합니다 <span className="text-red-500">*</span>
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#9575f4] text-white font-bold rounded-lg text-lg transition-colors hover:bg-[#7c5ce0] disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? '제출 중...' : '상담 신청하기'}
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
