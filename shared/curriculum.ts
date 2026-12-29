import type { CurriculumTrack } from './types';

// 실제 프로그래머스 C# 공식 지원 문제 180선 (5 Trails · 25 Chapters · 60 Lessons · 60일 완성)
export const CSHARP_CURRICULUM: CurriculumTrack[] = [
  {
    "id": "trail-1-novice-low",
    "title": "Trail 1. Novice Low",
    "subtitle": "C# 문법 · 문자열 · 배열 · LINQ 완전 정복 (Day 1~12)",
    "levelRange": "Lv.0",
    "chapters": [
      {
        "id": "t1-ch1",
        "title": "Chapter 1. 사칙연산과 조건 분기",
        "lessons": [
          {
            "id": "t1-l1",
            "title": "Lesson 1. C# 함수와 기본 연산",
            "subtitle": "Foundation · Day 1",
            "problems": [
              {
                "id": "120803",
                "title": "두 수의 차 구하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120803",
                "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120804",
                "title": "두 수의 곱 구하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120804",
                "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120805",
                "title": "몫 구하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120805",
                "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t1-l2",
            "title": "Lesson 2. 조건문과 분기 로직",
            "subtitle": "Foundation · Day 2",
            "problems": [
              {
                "id": "120807",
                "title": "숫자 비교하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120807",
                "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120810",
                "title": "나머지 구하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120810",
                "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120802",
                "title": "두 수의 합 구하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120802",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t1-ch2",
        "title": "Chapter 2. 반복문과 수열 제어",
        "lessons": [
          {
            "id": "t1-l3",
            "title": "Lesson 1. for / while 기초 패턴",
            "subtitle": "Foundation · Day 3",
            "problems": [
              {
                "id": "120830",
                "title": "양꼬치",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120830",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120814",
                "title": "피자 나눠 먹기 (1)",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120814",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "181937",
                "title": "n의 배수",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩 기초 트레이닝",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181937",
                "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t1-l4",
            "title": "Lesson 2. 수열과 누적 계산",
            "subtitle": "Foundation · Day 4",
            "problems": [
              {
                "id": "181936",
                "title": "공배수",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩 기초 트레이닝",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181936",
                "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120816",
                "title": "피자 나눠 먹기 (3)",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120816",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120825",
                "title": "문자 반복 출력하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120825",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t1-ch3",
        "title": "Chapter 3. 문자열과 StringBuilder",
        "lessons": [
          {
            "id": "t1-l5",
            "title": "Lesson 1. 문자열 탐색과 치환",
            "subtitle": "String · Day 5",
            "problems": [
              {
                "id": "181946",
                "title": "문자열 붙여서 출력하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩 기초 트레이닝",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181946",
                "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "181945",
                "title": "문자열 돌리기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩 기초 트레이닝",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181945",
                "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "181940",
                "title": "문자열 곱하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩 기초 트레이닝",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181940",
                "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t1-l6",
            "title": "Lesson 2. 대소문자·부분문자열 다루기",
            "subtitle": "String · Day 6",
            "problems": [
              {
                "id": "120822",
                "title": "뒤집힌 문자열",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120822",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "181941",
                "title": "문자 리스트를 문자열로 변환하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩 기초 트레이닝",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181941",
                "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120826",
                "title": "특정 문자 제거하기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120826",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t1-l7",
            "title": "Lesson 3. 문자열 파싱 실전",
            "subtitle": "String · Day 7",
            "problems": [
              {
                "id": "120908",
                "title": "문자열안에 문자열",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120908",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120849",
                "title": "모음 제거",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120849",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120851",
                "title": "숨어있는 숫자의 덧셈 (1)",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120851",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t1-ch4",
        "title": "Chapter 4. 배열과 LINQ 기초",
        "lessons": [
          {
            "id": "t1-l8",
            "title": "Lesson 1. 배열 순회와 집계(LINQ)",
            "subtitle": "Array · Day 8",
            "problems": [
              {
                "id": "120817",
                "title": "배열의 평균값",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120817",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120809",
                "title": "배열 두 배 만들기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120809",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120821",
                "title": "배열 뒤집기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120821",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t1-l9",
            "title": "Lesson 2. 배열 필터링과 변환",
            "subtitle": "Array · Day 9",
            "problems": [
              {
                "id": "120833",
                "title": "배열 자르기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120833",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120854",
                "title": "배열 원소의 길이",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120854",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120847",
                "title": "최댓값 만들기(1)",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120847",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t1-l10",
            "title": "Lesson 3. 인덱스 조작과 정렬 기초",
            "subtitle": "Array · Day 10",
            "problems": [
              {
                "id": "181929",
                "title": "원소들의 곱과 합",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩 기초 트레이닝",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181929",
                "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120903",
                "title": "배열의 유사도",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120903",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "181927",
                "title": "마지막 두 원소",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩 기초 트레이닝",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181927",
                "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t1-ch5",
        "title": "Chapter 5. 코딩테스트 입문 종합",
        "lessons": [
          {
            "id": "t1-l11",
            "title": "Lesson 1. 입문 핵심 구현 I",
            "subtitle": "Challenge · Day 11",
            "problems": [
              {
                "id": "120806",
                "title": "두 수의 나눗셈",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120806",
                "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120820",
                "title": "나이 출력",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120820",
                "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120829",
                "title": "각도기",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120829",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t1-l12",
            "title": "Lesson 2. 입문 핵심 구현 II",
            "subtitle": "Challenge · Day 12",
            "problems": [
              {
                "id": "120831",
                "title": "짝수의 합",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120831",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120819",
                "title": "아이스 아메리카노",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120819",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "120585",
                "title": "머쓱이보다 키 큰 사람",
                "level": "Lv.0",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 10,
                "estMinutes": 5,
                "category": "코딩테스트 입문",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120585",
                "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      }
    ],
    "problems": [
      {
        "id": "120803",
        "title": "두 수의 차 구하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120803",
        "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120804",
        "title": "두 수의 곱 구하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120804",
        "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120805",
        "title": "몫 구하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120805",
        "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120807",
        "title": "숫자 비교하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120807",
        "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120810",
        "title": "나머지 구하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120810",
        "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120802",
        "title": "두 수의 합 구하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120802",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120830",
        "title": "양꼬치",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120830",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120814",
        "title": "피자 나눠 먹기 (1)",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120814",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "181937",
        "title": "n의 배수",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩 기초 트레이닝",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181937",
        "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "181936",
        "title": "공배수",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩 기초 트레이닝",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181936",
        "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120816",
        "title": "피자 나눠 먹기 (3)",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120816",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120825",
        "title": "문자 반복 출력하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120825",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "181946",
        "title": "문자열 붙여서 출력하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩 기초 트레이닝",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181946",
        "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "181945",
        "title": "문자열 돌리기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩 기초 트레이닝",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181945",
        "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "181940",
        "title": "문자열 곱하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩 기초 트레이닝",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181940",
        "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120822",
        "title": "뒤집힌 문자열",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120822",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "181941",
        "title": "문자 리스트를 문자열로 변환하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩 기초 트레이닝",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181941",
        "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120826",
        "title": "특정 문자 제거하기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120826",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120908",
        "title": "문자열안에 문자열",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120908",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120849",
        "title": "모음 제거",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120849",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120851",
        "title": "숨어있는 숫자의 덧셈 (1)",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120851",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120817",
        "title": "배열의 평균값",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120817",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120809",
        "title": "배열 두 배 만들기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120809",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120821",
        "title": "배열 뒤집기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120821",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120833",
        "title": "배열 자르기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120833",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120854",
        "title": "배열 원소의 길이",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120854",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120847",
        "title": "최댓값 만들기(1)",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120847",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "181929",
        "title": "원소들의 곱과 합",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩 기초 트레이닝",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181929",
        "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120903",
        "title": "배열의 유사도",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120903",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "181927",
        "title": "마지막 두 원소",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩 기초 트레이닝",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181927",
        "hint": "코딩 기초 트레이닝 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120806",
        "title": "두 수의 나눗셈",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120806",
        "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120820",
        "title": "나이 출력",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120820",
        "hint": "코딩테스트 입문 · 정답률 91% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120829",
        "title": "각도기",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120829",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120831",
        "title": "짝수의 합",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120831",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120819",
        "title": "아이스 아메리카노",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120819",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "120585",
        "title": "머쓱이보다 키 큰 사람",
        "level": "Lv.0",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 10,
        "estMinutes": 5,
        "category": "코딩테스트 입문",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/120585",
        "hint": "코딩테스트 입문 · 정답률 90% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      }
    ]
  },
  {
    "id": "trail-2-novice-mid",
    "title": "Trail 2. Novice Mid",
    "subtitle": "신입 코테 1번 문제 100% 완파 (Lv.1 · Day 13~24)",
    "levelRange": "Lv.1",
    "chapters": [
      {
        "id": "t2-ch1",
        "title": "Chapter 1. 수학과 정수론 기초",
        "lessons": [
          {
            "id": "t2-l1",
            "title": "Lesson 1. 약수 · 자릿수 · 나머지 연산",
            "subtitle": "Math · Day 13",
            "problems": [
              {
                "id": "12937",
                "title": "짝수와 홀수",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12937",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12944",
                "title": "평균 구하기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12944",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12928",
                "title": "약수의 합",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12928",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t2-l2",
            "title": "Lesson 2. 진법 변환과 정수론 응용",
            "subtitle": "Math · Day 14",
            "problems": [
              {
                "id": "12931",
                "title": "자릿수 더하기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12931",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12947",
                "title": "하샤드 수",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12947",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12934",
                "title": "정수 제곱근 판별",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12934",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t2-ch2",
        "title": "Chapter 2. 문자열 파싱과 시뮬레이션",
        "lessons": [
          {
            "id": "t2-l3",
            "title": "Lesson 1. 문자 코드(ASCII)와 변환",
            "subtitle": "String · Day 15",
            "problems": [
              {
                "id": "12925",
                "title": "문자열을 정수로 바꾸기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12925",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12919",
                "title": "서울에서 김서방 찾기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12919",
                "hint": "연습문제 · 정답률 86% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12903",
                "title": "가운데 글자 가져오기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12903",
                "hint": "연습문제 · 정답률 85% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t2-l4",
            "title": "Lesson 2. 부분 문자열 비교와 탐색",
            "subtitle": "String · Day 16",
            "problems": [
              {
                "id": "12922",
                "title": "수박수박수박수박수박수?",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12922",
                "hint": "연습문제 · 정답률 85% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12917",
                "title": "문자열 내림차순으로 배치하기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12917",
                "hint": "연습문제 · 정답률 84% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12918",
                "title": "문자열 다루기 기본",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12918",
                "hint": "연습문제 · 정답률 82% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t2-l5",
            "title": "Lesson 3. 까다로운 문자열 구현",
            "subtitle": "String · Day 17",
            "problems": [
              {
                "id": "147355",
                "title": "크기가 작은 부분 문자열 ",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/147355",
                "hint": "연습문제 · 정답률 79% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12930",
                "title": "이상한 문자 만들기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12930",
                "hint": "연습문제 · 정답률 78% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12926",
                "title": "시저 암호",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12926",
                "hint": "연습문제 · 정답률 75% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t2-ch3",
        "title": "Chapter 3. 정렬 · 해시 · 그리디 입문",
        "lessons": [
          {
            "id": "t2-l6",
            "title": "Lesson 1. 정렬과 완전탐색 입문",
            "subtitle": "Core · Day 18",
            "problems": [
              {
                "id": "86491",
                "title": "최소직사각형",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "완전탐색",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/86491",
                "hint": "완전탐색 · 정답률 76% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42748",
                "title": "K번째수",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "정렬",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42748",
                "hint": "정렬 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "68644",
                "title": "두 개 뽑아서 더하기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "월간 코드 챌린지 시즌1",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/68644",
                "hint": "월간 코드 챌린지 시즌1 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t2-l7",
            "title": "Lesson 2. Dictionary(해시) 빈도 집계",
            "subtitle": "Core · Day 19",
            "problems": [
              {
                "id": "134240",
                "title": "푸드 파이트 대회",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/134240",
                "hint": "연습문제 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "138477",
                "title": "명예의 전당 (1)",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/138477",
                "hint": "연습문제 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "159994",
                "title": "카드 뭉치",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/159994",
                "hint": "연습문제 · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t2-l8",
            "title": "Lesson 3. 그리디와 배열 시뮬레이션",
            "subtitle": "Core · Day 20",
            "problems": [
              {
                "id": "42840",
                "title": "모의고사",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "완전탐색",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42840",
                "hint": "완전탐색 · 정답률 68% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "135808",
                "title": "과일 장수",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/135808",
                "hint": "연습문제 · 정답률 66% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42862",
                "title": "체육복",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "탐욕법(Greedy)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42862",
                "hint": "탐욕법(Greedy) · 정답률 60% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t2-ch4",
        "title": "Chapter 4. 월간 챌린지 & 구현 응용",
        "lessons": [
          {
            "id": "t2-l9",
            "title": "Lesson 1. 구현 문제 사고력 훈련 I",
            "subtitle": "Practice · Day 21",
            "problems": [
              {
                "id": "12912",
                "title": "두 정수 사이의 합",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12912",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12932",
                "title": "자연수 뒤집어 배열로 만들기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12932",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12954",
                "title": "x만큼 간격이 있는 n개의 숫자",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12954",
                "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t2-l10",
            "title": "Lesson 2. 구현 문제 사고력 훈련 II",
            "subtitle": "Practice · Day 22",
            "problems": [
              {
                "id": "12948",
                "title": "핸드폰 번호 가리기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12948",
                "hint": "연습문제 · 정답률 86% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12910",
                "title": "나누어 떨어지는 숫자 배열",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12910",
                "hint": "연습문제 · 정답률 87% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12943",
                "title": "콜라츠 추측",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12943",
                "hint": "연습문제 · 정답률 86% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t2-ch5",
        "title": "Chapter 5. 카카오 · PCCP Lv.1 기출",
        "lessons": [
          {
            "id": "t2-l11",
            "title": "Lesson 1. 기업 기출 1번 문제 I",
            "subtitle": "Real Test · Day 23",
            "problems": [
              {
                "id": "81301",
                "title": "숫자 문자열과 영단어",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "2021 카카오 채용연계형 인턴십",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/81301",
                "hint": "2021 카카오 채용연계형 인턴십 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "77484",
                "title": "로또의 최고 순위와 최저 순위",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "2021 Dev-Matching: 웹 백엔드 개발자(상반기)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/77484",
                "hint": "2021 Dev-Matching: 웹 백엔드 개발자(상반기) · 정답률 61% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "92334",
                "title": "신고 결과 받기",
                "level": "Lv.1",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "2022 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92334",
                "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 43% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t2-l12",
            "title": "Lesson 2. 기업 기출 1번 문제 II",
            "subtitle": "Real Test · Day 24",
            "problems": [
              {
                "id": "118666",
                "title": "성격 유형 검사하기",
                "level": "Lv.1",
                "difficulty": "Easy",
                "stage": "기본 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "2022 KAKAO TECH INTERNSHIP",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/118666",
                "hint": "2022 KAKAO TECH INTERNSHIP · 정답률 56% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "150370",
                "title": "개인정보 수집 유효기간",
                "level": "Lv.1",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "2023 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150370",
                "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "258712",
                "title": "가장 많이 받은 선물",
                "level": "Lv.1",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 15,
                "estMinutes": 12,
                "category": "2024 KAKAO WINTER INTERNSHIP",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258712",
                "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 32% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      }
    ],
    "problems": [
      {
        "id": "12937",
        "title": "짝수와 홀수",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12937",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12944",
        "title": "평균 구하기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12944",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12928",
        "title": "약수의 합",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12928",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12931",
        "title": "자릿수 더하기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12931",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12947",
        "title": "하샤드 수",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12947",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12934",
        "title": "정수 제곱근 판별",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12934",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12925",
        "title": "문자열을 정수로 바꾸기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12925",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12919",
        "title": "서울에서 김서방 찾기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12919",
        "hint": "연습문제 · 정답률 86% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12903",
        "title": "가운데 글자 가져오기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12903",
        "hint": "연습문제 · 정답률 85% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12922",
        "title": "수박수박수박수박수박수?",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12922",
        "hint": "연습문제 · 정답률 85% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12917",
        "title": "문자열 내림차순으로 배치하기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12917",
        "hint": "연습문제 · 정답률 84% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12918",
        "title": "문자열 다루기 기본",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12918",
        "hint": "연습문제 · 정답률 82% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "147355",
        "title": "크기가 작은 부분 문자열 ",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/147355",
        "hint": "연습문제 · 정답률 79% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12930",
        "title": "이상한 문자 만들기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12930",
        "hint": "연습문제 · 정답률 78% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12926",
        "title": "시저 암호",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12926",
        "hint": "연습문제 · 정답률 75% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "86491",
        "title": "최소직사각형",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "완전탐색",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/86491",
        "hint": "완전탐색 · 정답률 76% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42748",
        "title": "K번째수",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "정렬",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42748",
        "hint": "정렬 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "68644",
        "title": "두 개 뽑아서 더하기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "월간 코드 챌린지 시즌1",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/68644",
        "hint": "월간 코드 챌린지 시즌1 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "134240",
        "title": "푸드 파이트 대회",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/134240",
        "hint": "연습문제 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "138477",
        "title": "명예의 전당 (1)",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/138477",
        "hint": "연습문제 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "159994",
        "title": "카드 뭉치",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/159994",
        "hint": "연습문제 · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42840",
        "title": "모의고사",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "완전탐색",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42840",
        "hint": "완전탐색 · 정답률 68% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "135808",
        "title": "과일 장수",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/135808",
        "hint": "연습문제 · 정답률 66% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42862",
        "title": "체육복",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "탐욕법(Greedy)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42862",
        "hint": "탐욕법(Greedy) · 정답률 60% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12912",
        "title": "두 정수 사이의 합",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12912",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12932",
        "title": "자연수 뒤집어 배열로 만들기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12932",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12954",
        "title": "x만큼 간격이 있는 n개의 숫자",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12954",
        "hint": "연습문제 · 정답률 88% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12948",
        "title": "핸드폰 번호 가리기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12948",
        "hint": "연습문제 · 정답률 86% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12910",
        "title": "나누어 떨어지는 숫자 배열",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12910",
        "hint": "연습문제 · 정답률 87% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12943",
        "title": "콜라츠 추측",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12943",
        "hint": "연습문제 · 정답률 86% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "81301",
        "title": "숫자 문자열과 영단어",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "2021 카카오 채용연계형 인턴십",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/81301",
        "hint": "2021 카카오 채용연계형 인턴십 · 정답률 74% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "77484",
        "title": "로또의 최고 순위와 최저 순위",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "2021 Dev-Matching: 웹 백엔드 개발자(상반기)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/77484",
        "hint": "2021 Dev-Matching: 웹 백엔드 개발자(상반기) · 정답률 61% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "92334",
        "title": "신고 결과 받기",
        "level": "Lv.1",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "2022 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92334",
        "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 43% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "118666",
        "title": "성격 유형 검사하기",
        "level": "Lv.1",
        "difficulty": "Easy",
        "stage": "기본 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "2022 KAKAO TECH INTERNSHIP",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/118666",
        "hint": "2022 KAKAO TECH INTERNSHIP · 정답률 56% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "150370",
        "title": "개인정보 수집 유효기간",
        "level": "Lv.1",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "2023 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150370",
        "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "258712",
        "title": "가장 많이 받은 선물",
        "level": "Lv.1",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 15,
        "estMinutes": 12,
        "category": "2024 KAKAO WINTER INTERNSHIP",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258712",
        "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 32% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      }
    ]
  },
  {
    "id": "trail-3-novice-high",
    "title": "Trail 3. Novice High",
    "subtitle": "고득점 Kit 필수 자료구조 & 알고리즘 (Lv.2 · Day 25~36)",
    "levelRange": "Lv.2",
    "chapters": [
      {
        "id": "t3-ch1",
        "title": "Chapter 1. 스택(Stack) & 큐(Queue)",
        "lessons": [
          {
            "id": "t3-l1",
            "title": "Lesson 1. 스택/큐 기본 패턴 (괄호·기능개발)",
            "subtitle": "Kit · Day 25",
            "problems": [
              {
                "id": "12909",
                "title": "올바른 괄호",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "스택/큐",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12909",
                "hint": "스택/큐 · 정답률 80% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42586",
                "title": "기능개발",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "스택/큐",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42586",
                "hint": "스택/큐 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42587",
                "title": "프로세스",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "스택/큐",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42587",
                "hint": "스택/큐 · 정답률 67% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t3-l2",
            "title": "Lesson 2. 단조 스택과 큐 시뮬레이션",
            "subtitle": "Kit · Day 26",
            "problems": [
              {
                "id": "42584",
                "title": "주식가격",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "스택/큐",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42584",
                "hint": "스택/큐 · 정답률 64% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42583",
                "title": "다리를 지나는 트럭",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "스택/큐",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42583",
                "hint": "스택/큐 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "76502",
                "title": "괄호 회전하기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "월간 코드 챌린지 시즌2",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/76502",
                "hint": "월간 코드 챌린지 시즌2 · 정답률 70% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t3-ch2",
        "title": "Chapter 2. 정렬 & 해시(Dictionary) 심화",
        "lessons": [
          {
            "id": "t3-l3",
            "title": "Lesson 1. 커스텀 정렬과 해시 조합",
            "subtitle": "Kit · Day 27",
            "problems": [
              {
                "id": "42578",
                "title": "의상",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "해시",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42578",
                "hint": "해시 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42747",
                "title": "H-Index",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "정렬",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42747",
                "hint": "정렬 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42746",
                "title": "가장 큰 수",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "정렬",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42746",
                "hint": "정렬 · 정답률 59% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t3-l4",
            "title": "Lesson 2. 해시 빈도·슬라이딩 윈도우 응용",
            "subtitle": "Kit · Day 28",
            "problems": [
              {
                "id": "138476",
                "title": "귤 고르기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/138476",
                "hint": "연습문제 · 정답률 73% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "131127",
                "title": "할인 행사",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/131127",
                "hint": "연습문제 · 정답률 70% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "132265",
                "title": "롤케이크 자르기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/132265",
                "hint": "연습문제 · 정답률 68% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t3-ch3",
        "title": "Chapter 3. 완전탐색 & 백트래킹",
        "lessons": [
          {
            "id": "t3-l5",
            "title": "Lesson 1. 완전탐색 기본 (소수·카펫)",
            "subtitle": "Kit · Day 29",
            "problems": [
              {
                "id": "42842",
                "title": "카펫",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "완전탐색",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42842",
                "hint": "완전탐색 · 정답률 75% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "87946",
                "title": "피로도",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "완전탐색",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/87946",
                "hint": "완전탐색 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "84512",
                "title": "모음사전",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "완전탐색",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/84512",
                "hint": "완전탐색 · 정답률 66% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t3-l6",
            "title": "Lesson 2. 순열·조합과 백트래킹",
            "subtitle": "Kit · Day 30",
            "problems": [
              {
                "id": "42839",
                "title": "소수 찾기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "완전탐색",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42839",
                "hint": "완전탐색 · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "86971",
                "title": "전력망을 둘로 나누기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "완전탐색",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/86971",
                "hint": "완전탐색 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "92335",
                "title": "k진수에서 소수 개수 구하기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2022 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92335",
                "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 63% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t3-l7",
            "title": "Lesson 3. 트리 분할과 상태 탐색",
            "subtitle": "Kit · Day 31",
            "problems": [
              {
                "id": "150368",
                "title": "이모티콘 할인행사",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2023 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150368",
                "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 45% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "92342",
                "title": "양궁대회",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2022 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92342",
                "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 40% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12939",
                "title": "최댓값과 최솟값",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12939",
                "hint": "연습문제 · 정답률 80% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t3-ch4",
        "title": "Chapter 4. 탐욕법(Greedy) 최적화",
        "lessons": [
          {
            "id": "t3-l8",
            "title": "Lesson 1. 그리디 핵심 발상 (큰 수·구명보트)",
            "subtitle": "Kit · Day 32",
            "problems": [
              {
                "id": "42883",
                "title": "큰 수 만들기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "탐욕법(Greedy)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42883",
                "hint": "탐욕법(Greedy) · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42860",
                "title": "조이스틱",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "탐욕법(Greedy)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42860",
                "hint": "탐욕법(Greedy) · 정답률 40% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12980",
                "title": "점프와 순간 이동",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "Summer/Winter Coding(~2018)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12980",
                "hint": "Summer/Winter Coding(~2018) · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t3-l9",
            "title": "Lesson 2. 구간 스케줄링과 탐욕 응용",
            "subtitle": "Kit · Day 33",
            "problems": [
              {
                "id": "131701",
                "title": "연속 부분 수열 합의 개수",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/131701",
                "hint": "연습문제 · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "154539",
                "title": "뒤에 있는 큰 수 찾기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/154539",
                "hint": "연습문제 · 정답률 65% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "148653",
                "title": "마법의 엘리베이터",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/148653",
                "hint": "연습문제 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t3-ch5",
        "title": "Chapter 5. DFS / BFS 탐색 마스터",
        "lessons": [
          {
            "id": "t3-l10",
            "title": "Lesson 1. DFS/BFS 기본 (타겟넘버·최단거리)",
            "subtitle": "Kit · Day 34",
            "problems": [
              {
                "id": "1844",
                "title": "게임 맵 최단거리",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "깊이/너비 우선 탐색(DFS/BFS)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/1844",
                "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 67% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "43165",
                "title": "타겟 넘버",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "깊이/너비 우선 탐색(DFS/BFS)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43165",
                "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 66% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "154538",
                "title": "숫자 변환하기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/154538",
                "hint": "연습문제 · 정답률 63% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t3-l11",
            "title": "Lesson 2. 2차원 격자 BFS 실전",
            "subtitle": "Graph · Day 35",
            "problems": [
              {
                "id": "159993",
                "title": "미로 탈출",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/159993",
                "hint": "연습문제 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "68936",
                "title": "쿼드압축 후 개수 세기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "월간 코드 챌린지 시즌1",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/68936",
                "hint": "월간 코드 챌린지 시즌1 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12978",
                "title": "배달",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "Summer/Winter Coding(~2018)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12978",
                "hint": "Summer/Winter Coding(~2018) · 정답률 56% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t3-l12",
            "title": "Lesson 3. 상태 공간 BFS와 최단 경로",
            "subtitle": "Graph · Day 36",
            "problems": [
              {
                "id": "169199",
                "title": "리코쳇 로봇",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/169199",
                "hint": "연습문제 · 정답률 54% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "154540",
                "title": "무인도 여행",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/154540",
                "hint": "연습문제 · 정답률 51% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12946",
                "title": "하노이의 탑",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12946",
                "hint": "연습문제 · 정답률 48% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      }
    ],
    "problems": [
      {
        "id": "12909",
        "title": "올바른 괄호",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "스택/큐",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12909",
        "hint": "스택/큐 · 정답률 80% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42586",
        "title": "기능개발",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "스택/큐",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42586",
        "hint": "스택/큐 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42587",
        "title": "프로세스",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "스택/큐",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42587",
        "hint": "스택/큐 · 정답률 67% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42584",
        "title": "주식가격",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "스택/큐",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42584",
        "hint": "스택/큐 · 정답률 64% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42583",
        "title": "다리를 지나는 트럭",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "스택/큐",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42583",
        "hint": "스택/큐 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "76502",
        "title": "괄호 회전하기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "월간 코드 챌린지 시즌2",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/76502",
        "hint": "월간 코드 챌린지 시즌2 · 정답률 70% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42578",
        "title": "의상",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "해시",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42578",
        "hint": "해시 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42747",
        "title": "H-Index",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "정렬",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42747",
        "hint": "정렬 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42746",
        "title": "가장 큰 수",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "정렬",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42746",
        "hint": "정렬 · 정답률 59% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "138476",
        "title": "귤 고르기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/138476",
        "hint": "연습문제 · 정답률 73% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "131127",
        "title": "할인 행사",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/131127",
        "hint": "연습문제 · 정답률 70% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "132265",
        "title": "롤케이크 자르기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/132265",
        "hint": "연습문제 · 정답률 68% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42842",
        "title": "카펫",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "완전탐색",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42842",
        "hint": "완전탐색 · 정답률 75% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "87946",
        "title": "피로도",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "완전탐색",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/87946",
        "hint": "완전탐색 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "84512",
        "title": "모음사전",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "완전탐색",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/84512",
        "hint": "완전탐색 · 정답률 66% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42839",
        "title": "소수 찾기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "완전탐색",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42839",
        "hint": "완전탐색 · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "86971",
        "title": "전력망을 둘로 나누기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "완전탐색",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/86971",
        "hint": "완전탐색 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "92335",
        "title": "k진수에서 소수 개수 구하기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2022 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92335",
        "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 63% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "150368",
        "title": "이모티콘 할인행사",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2023 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150368",
        "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 45% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "92342",
        "title": "양궁대회",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2022 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92342",
        "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 40% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12939",
        "title": "최댓값과 최솟값",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12939",
        "hint": "연습문제 · 정답률 80% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42883",
        "title": "큰 수 만들기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "탐욕법(Greedy)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42883",
        "hint": "탐욕법(Greedy) · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42860",
        "title": "조이스틱",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "탐욕법(Greedy)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42860",
        "hint": "탐욕법(Greedy) · 정답률 40% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12980",
        "title": "점프와 순간 이동",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "Summer/Winter Coding(~2018)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12980",
        "hint": "Summer/Winter Coding(~2018) · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "131701",
        "title": "연속 부분 수열 합의 개수",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/131701",
        "hint": "연습문제 · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "154539",
        "title": "뒤에 있는 큰 수 찾기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/154539",
        "hint": "연습문제 · 정답률 65% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "148653",
        "title": "마법의 엘리베이터",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/148653",
        "hint": "연습문제 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "1844",
        "title": "게임 맵 최단거리",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "깊이/너비 우선 탐색(DFS/BFS)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/1844",
        "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 67% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "43165",
        "title": "타겟 넘버",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "깊이/너비 우선 탐색(DFS/BFS)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43165",
        "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 66% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "154538",
        "title": "숫자 변환하기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/154538",
        "hint": "연습문제 · 정답률 63% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "159993",
        "title": "미로 탈출",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/159993",
        "hint": "연습문제 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "68936",
        "title": "쿼드압축 후 개수 세기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "월간 코드 챌린지 시즌1",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/68936",
        "hint": "월간 코드 챌린지 시즌1 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12978",
        "title": "배달",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "Summer/Winter Coding(~2018)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12978",
        "hint": "Summer/Winter Coding(~2018) · 정답률 56% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "169199",
        "title": "리코쳇 로봇",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/169199",
        "hint": "연습문제 · 정답률 54% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "154540",
        "title": "무인도 여행",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/154540",
        "hint": "연습문제 · 정답률 51% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12946",
        "title": "하노이의 탑",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12946",
        "hint": "연습문제 · 정답률 48% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      }
    ]
  },
  {
    "id": "trail-4-intermediate-low",
    "title": "Trail 4. Intermediate Low",
    "subtitle": "신입 코테 당락 결정구간 — Lv.2 실전 완파 (Day 37~48)",
    "levelRange": "Lv.2",
    "chapters": [
      {
        "id": "t4-ch1",
        "title": "Chapter 1. Lv.2 핵심 구현 & 시뮬레이션",
        "lessons": [
          {
            "id": "t4-l1",
            "title": "Lesson 1. 문자열·행렬 구현 I",
            "subtitle": "Impl · Day 37",
            "problems": [
              {
                "id": "12951",
                "title": "JadenCase 문자열 만들기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12951",
                "hint": "연습문제 · 정답률 80% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12949",
                "title": "행렬의 곱셈",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12949",
                "hint": "연습문제 · 정답률 68% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "152996",
                "title": "시소 짝꿍",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/152996",
                "hint": "연습문제 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t4-l2",
            "title": "Lesson 2. 조건 분기와 시뮬레이션 II",
            "subtitle": "Impl · Day 38",
            "problems": [
              {
                "id": "155651",
                "title": "호텔 대실",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/155651",
                "hint": "연습문제 · 정답률 56% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "147354",
                "title": "테이블 해시 함수",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/147354",
                "hint": "연습문제 · 정답률 51% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "134239",
                "title": "우박수열 정적분",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/134239",
                "hint": "연습문제 · 정답률 49% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t4-l3",
            "title": "Lesson 3. 복합 구현 문제 돌파",
            "subtitle": "Impl · Day 39",
            "problems": [
              {
                "id": "176962",
                "title": "과제 진행하기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/176962",
                "hint": "연습문제 · 정답률 45% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12952",
                "title": "N-Queen",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12952",
                "hint": "연습문제 · 정답률 44% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "160585",
                "title": "혼자서 하는 틱택토",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/160585",
                "hint": "연습문제 · 정답률 43% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t4-ch2",
        "title": "Chapter 2. 동적계획법(DP) 입문",
        "lessons": [
          {
            "id": "t4-l4",
            "title": "Lesson 1. 1차원 점화식 DP (피보나치·타일링)",
            "subtitle": "DP · Day 40",
            "problems": [
              {
                "id": "12945",
                "title": "피보나치 수",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12945",
                "hint": "연습문제 · 정답률 75% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12914",
                "title": "멀리 뛰기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12914",
                "hint": "연습문제 · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12941",
                "title": "최솟값 만들기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12941",
                "hint": "연습문제 · 정답률 80% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t4-l5",
            "title": "Lesson 2. 2차원 DP와 상태 전이",
            "subtitle": "DP · Day 41",
            "problems": [
              {
                "id": "12911",
                "title": "다음 큰 숫자",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12911",
                "hint": "연습문제 · 정답률 76% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12953",
                "title": "N개의 최소공배수",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12953",
                "hint": "연습문제 · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "178870",
                "title": "연속된 부분 수열의 합",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/178870",
                "hint": "연습문제 · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t4-ch3",
        "title": "Chapter 3. 투포인터 · 누적합 · 우선순위큐",
        "lessons": [
          {
            "id": "t4-l6",
            "title": "Lesson 1. 투포인터와 연속 부분 수열",
            "subtitle": "TwoPointer · Day 42",
            "problems": [
              {
                "id": "118667",
                "title": "두 큐 합 같게 만들기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2022 KAKAO TECH INTERNSHIP",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/118667",
                "hint": "2022 KAKAO TECH INTERNSHIP · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "142085",
                "title": "디펜스 게임",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/142085",
                "hint": "연습문제 · 정답률 53% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "140107",
                "title": "점 찍기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/140107",
                "hint": "연습문제 · 정답률 43% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t4-l7",
            "title": "Lesson 2. 누적합과 우선순위 큐 활용",
            "subtitle": "PrefixSum · Day 43",
            "problems": [
              {
                "id": "70129",
                "title": "이진 변환 반복하기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "월간 코드 챌린지 시즌1",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/70129",
                "hint": "월간 코드 챌린지 시즌1 · 정답률 78% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12985",
                "title": "예상 대진표",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2017 팁스타운",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12985",
                "hint": "2017 팁스타운 · 정답률 71% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12981",
                "title": "영어 끝말잇기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "Summer/Winter Coding(~2018)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12981",
                "hint": "Summer/Winter Coding(~2018) · 정답률 70% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t4-ch4",
        "title": "Chapter 4. 월간 챌린지 & Summer/Winter",
        "lessons": [
          {
            "id": "t4-l8",
            "title": "Lesson 1. 사고력 확장 기출 I",
            "subtitle": "Challenge · Day 44",
            "problems": [
              {
                "id": "49993",
                "title": "스킬트리",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "Summer/Winter Coding(~2018)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/49993",
                "hint": "Summer/Winter Coding(~2018) · 정답률 62% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "87390",
                "title": "n^2 배열 자르기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "월간 코드 챌린지 시즌3",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/87390",
                "hint": "월간 코드 챌린지 시즌3 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "49994",
                "title": "방문 길이",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "Summer/Winter Coding(~2018)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/49994",
                "hint": "Summer/Winter Coding(~2018) · 정답률 65% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t4-l9",
            "title": "Lesson 2. 사고력 확장 기출 II",
            "subtitle": "Challenge · Day 45",
            "problems": [
              {
                "id": "62048",
                "title": "멀쩡한 사각형",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "Summer/Winter Coding(2019)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/62048",
                "hint": "Summer/Winter Coding(2019) · 정답률 45% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "68645",
                "title": "삼각 달팽이",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "월간 코드 챌린지 시즌1",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/68645",
                "hint": "월간 코드 챌린지 시즌1 · 정답률 56% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "77885",
                "title": "2개 이하로 다른 비트",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "월간 코드 챌린지 시즌2",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/77885",
                "hint": "월간 코드 챌린지 시즌2 · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t4-ch5",
        "title": "Chapter 5. 카카오 · PCCP · 코드챌린지 Lv.2",
        "lessons": [
          {
            "id": "t4-l10",
            "title": "Lesson 1. 대기업 실전 기출 Lv.2 — Set A",
            "subtitle": "Real Test · Day 46",
            "problems": [
              {
                "id": "92341",
                "title": "주차 요금 계산",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2022 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92341",
                "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 62% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "81302",
                "title": "거리두기 확인하기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2021 카카오 채용연계형 인턴십",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/81302",
                "hint": "2021 카카오 채용연계형 인턴십 · 정답률 50% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "77485",
                "title": "행렬 테두리 회전하기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2021 Dev-Matching: 웹 백엔드 개발자(상반기)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/77485",
                "hint": "2021 Dev-Matching: 웹 백엔드 개발자(상반기) · 정답률 50% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t4-l11",
            "title": "Lesson 2. 대기업 실전 기출 Lv.2 — Set B",
            "subtitle": "Real Test · Day 47",
            "problems": [
              {
                "id": "340212",
                "title": "[PCCP 기출문제] 2번 / 퍼즐 게임 챌린지",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "PCCP 기출문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/340212",
                "hint": "PCCP 기출문제 · 정답률 48% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "150369",
                "title": "택배 배달과 수거하기",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2023 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150369",
                "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 39% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "389479",
                "title": "서버 증설 횟수",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2025 프로그래머스 코드챌린지 2차 예선",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/389479",
                "hint": "2025 프로그래머스 코드챌린지 2차 예선 · 정답률 55% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t4-l12",
            "title": "Lesson 3. 대기업 실전 기출 Lv.2 — Set C",
            "subtitle": "Real Test · Day 48",
            "problems": [
              {
                "id": "258711",
                "title": "도넛과 막대 그래프",
                "level": "Lv.2",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2024 KAKAO WINTER INTERNSHIP",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258711",
                "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 27% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "389480",
                "title": "완전범죄",
                "level": "Lv.2",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2025 프로그래머스 코드챌린지 2차 예선",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/389480",
                "hint": "2025 프로그래머스 코드챌린지 2차 예선 · 정답률 33% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "388352",
                "title": "비밀 코드 해독",
                "level": "Lv.2",
                "difficulty": "Medium",
                "stage": "테스트 문제",
                "xp": 25,
                "estMinutes": 20,
                "category": "2025 프로그래머스 코드챌린지 1차 예선",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/388352",
                "hint": "2025 프로그래머스 코드챌린지 1차 예선 · 정답률 47% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      }
    ],
    "problems": [
      {
        "id": "12951",
        "title": "JadenCase 문자열 만들기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12951",
        "hint": "연습문제 · 정답률 80% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12949",
        "title": "행렬의 곱셈",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12949",
        "hint": "연습문제 · 정답률 68% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "152996",
        "title": "시소 짝꿍",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/152996",
        "hint": "연습문제 · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "155651",
        "title": "호텔 대실",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/155651",
        "hint": "연습문제 · 정답률 56% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "147354",
        "title": "테이블 해시 함수",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/147354",
        "hint": "연습문제 · 정답률 51% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "134239",
        "title": "우박수열 정적분",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/134239",
        "hint": "연습문제 · 정답률 49% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "176962",
        "title": "과제 진행하기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/176962",
        "hint": "연습문제 · 정답률 45% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12952",
        "title": "N-Queen",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12952",
        "hint": "연습문제 · 정답률 44% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "160585",
        "title": "혼자서 하는 틱택토",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/160585",
        "hint": "연습문제 · 정답률 43% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12945",
        "title": "피보나치 수",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12945",
        "hint": "연습문제 · 정답률 75% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12914",
        "title": "멀리 뛰기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12914",
        "hint": "연습문제 · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12941",
        "title": "최솟값 만들기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12941",
        "hint": "연습문제 · 정답률 80% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12911",
        "title": "다음 큰 숫자",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12911",
        "hint": "연습문제 · 정답률 76% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12953",
        "title": "N개의 최소공배수",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12953",
        "hint": "연습문제 · 정답률 72% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "178870",
        "title": "연속된 부분 수열의 합",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/178870",
        "hint": "연습문제 · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "118667",
        "title": "두 큐 합 같게 만들기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2022 KAKAO TECH INTERNSHIP",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/118667",
        "hint": "2022 KAKAO TECH INTERNSHIP · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "142085",
        "title": "디펜스 게임",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/142085",
        "hint": "연습문제 · 정답률 53% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "140107",
        "title": "점 찍기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/140107",
        "hint": "연습문제 · 정답률 43% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "70129",
        "title": "이진 변환 반복하기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "월간 코드 챌린지 시즌1",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/70129",
        "hint": "월간 코드 챌린지 시즌1 · 정답률 78% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12985",
        "title": "예상 대진표",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2017 팁스타운",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12985",
        "hint": "2017 팁스타운 · 정답률 71% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12981",
        "title": "영어 끝말잇기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "Summer/Winter Coding(~2018)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12981",
        "hint": "Summer/Winter Coding(~2018) · 정답률 70% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "49993",
        "title": "스킬트리",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "Summer/Winter Coding(~2018)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/49993",
        "hint": "Summer/Winter Coding(~2018) · 정답률 62% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "87390",
        "title": "n^2 배열 자르기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "월간 코드 챌린지 시즌3",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/87390",
        "hint": "월간 코드 챌린지 시즌3 · 정답률 69% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "49994",
        "title": "방문 길이",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "Summer/Winter Coding(~2018)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/49994",
        "hint": "Summer/Winter Coding(~2018) · 정답률 65% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "62048",
        "title": "멀쩡한 사각형",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "Summer/Winter Coding(2019)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/62048",
        "hint": "Summer/Winter Coding(2019) · 정답률 45% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "68645",
        "title": "삼각 달팽이",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "월간 코드 챌린지 시즌1",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/68645",
        "hint": "월간 코드 챌린지 시즌1 · 정답률 56% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "77885",
        "title": "2개 이하로 다른 비트",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "월간 코드 챌린지 시즌2",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/77885",
        "hint": "월간 코드 챌린지 시즌2 · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "92341",
        "title": "주차 요금 계산",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2022 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92341",
        "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 62% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "81302",
        "title": "거리두기 확인하기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2021 카카오 채용연계형 인턴십",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/81302",
        "hint": "2021 카카오 채용연계형 인턴십 · 정답률 50% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "77485",
        "title": "행렬 테두리 회전하기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2021 Dev-Matching: 웹 백엔드 개발자(상반기)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/77485",
        "hint": "2021 Dev-Matching: 웹 백엔드 개발자(상반기) · 정답률 50% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "340212",
        "title": "[PCCP 기출문제] 2번 / 퍼즐 게임 챌린지",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "PCCP 기출문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/340212",
        "hint": "PCCP 기출문제 · 정답률 48% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "150369",
        "title": "택배 배달과 수거하기",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2023 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150369",
        "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 39% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "389479",
        "title": "서버 증설 횟수",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2025 프로그래머스 코드챌린지 2차 예선",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/389479",
        "hint": "2025 프로그래머스 코드챌린지 2차 예선 · 정답률 55% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "258711",
        "title": "도넛과 막대 그래프",
        "level": "Lv.2",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2024 KAKAO WINTER INTERNSHIP",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258711",
        "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 27% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "389480",
        "title": "완전범죄",
        "level": "Lv.2",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2025 프로그래머스 코드챌린지 2차 예선",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/389480",
        "hint": "2025 프로그래머스 코드챌린지 2차 예선 · 정답률 33% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "388352",
        "title": "비밀 코드 해독",
        "level": "Lv.2",
        "difficulty": "Medium",
        "stage": "테스트 문제",
        "xp": 25,
        "estMinutes": 20,
        "category": "2025 프로그래머스 코드챌린지 1차 예선",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/388352",
        "hint": "2025 프로그래머스 코드챌린지 1차 예선 · 정답률 47% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      }
    ]
  },
  {
    "id": "trail-5-intermediate-high",
    "title": "Trail 5. Intermediate High",
    "subtitle": "상위권 대기업 3~4번 돌파 (Lv.3~4 심화 · Day 49~60)",
    "levelRange": "Lv.3 ~ Lv.4",
    "chapters": [
      {
        "id": "t5-ch1",
        "title": "Chapter 1. 그래프 · DFS/BFS 최단경로 심화",
        "lessons": [
          {
            "id": "t5-l1",
            "title": "Lesson 1. 연결 요소와 단어 변환 (Kit)",
            "subtitle": "Graph · Day 49",
            "problems": [
              {
                "id": "43162",
                "title": "네트워크",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "깊이/너비 우선 탐색(DFS/BFS)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43162",
                "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 65% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "43163",
                "title": "단어 변환",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "깊이/너비 우선 탐색(DFS/BFS)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43163",
                "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 64% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "43164",
                "title": "여행경로",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "깊이/너비 우선 탐색(DFS/BFS)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43164",
                "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t5-l2",
            "title": "Lesson 2. 경로 복원과 그래프 순위",
            "subtitle": "Graph · Day 50",
            "problems": [
              {
                "id": "87694",
                "title": "아이템 줍기",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "깊이/너비 우선 탐색(DFS/BFS)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/87694",
                "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 33% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "84021",
                "title": "퍼즐 조각 채우기",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "깊이/너비 우선 탐색(DFS/BFS)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/84021",
                "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 18% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "49189",
                "title": "가장 먼 노드",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "그래프",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/49189",
                "hint": "그래프 · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t5-l3",
            "title": "Lesson 3. 다익스트라·BFS 최단거리 심화",
            "subtitle": "Graph · Day 51",
            "problems": [
              {
                "id": "49191",
                "title": "순위",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "그래프",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/49191",
                "hint": "그래프 · 정답률 46% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "132266",
                "title": "부대복귀",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/132266",
                "hint": "연습문제 · 정답률 53% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "150365",
                "title": "미로 탈출 명령어",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2023 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150365",
                "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 41% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t5-ch2",
        "title": "Chapter 2. PriorityQueue(힙) & 해시 심화",
        "lessons": [
          {
            "id": "t5-l4",
            "title": "Lesson 1. 이중우선순위큐 · 디스크 · 베스트앨범",
            "subtitle": "Heap/Hash · Day 52",
            "problems": [
              {
                "id": "42628",
                "title": "이중우선순위큐",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "힙(Heap)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42628",
                "hint": "힙(Heap) · 정답률 63% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42579",
                "title": "베스트앨범",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "해시",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42579",
                "hint": "해시 · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "42627",
                "title": "디스크 컨트롤러",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "힙(Heap)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42627",
                "hint": "힙(Heap) · 정답률 48% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t5-l5",
            "title": "Lesson 2. 정렬과 우선순위 큐 최적화",
            "subtitle": "Heap/Hash · Day 53",
            "problems": [
              {
                "id": "12927",
                "title": "야근 지수",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12927",
                "hint": "연습문제 · 정답률 64% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12987",
                "title": "숫자 게임",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "Summer/Winter Coding(~2018)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12987",
                "hint": "Summer/Winter Coding(~2018) · 정답률 61% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "152995",
                "title": "인사고과",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/152995",
                "hint": "연습문제 · 정답률 47% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t5-ch3",
        "title": "Chapter 3. 이분탐색(Parametric) & 그리디 심화",
        "lessons": [
          {
            "id": "t5-l6",
            "title": "Lesson 1. 매개변수 탐색 (입국심사·징검다리)",
            "subtitle": "BinarySearch · Day 54",
            "problems": [
              {
                "id": "42861",
                "title": "섬 연결하기",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "탐욕법(Greedy)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42861",
                "hint": "탐욕법(Greedy) · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "43238",
                "title": "입국심사",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "이분탐색",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43238",
                "hint": "이분탐색 · 정답률 50% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "43236",
                "title": "징검다리",
                "level": "Lv.4",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "이분탐색",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43236",
                "hint": "이분탐색 · 정답률 32% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t5-l7",
            "title": "Lesson 2. 그리디 증명과 구간 커버",
            "subtitle": "Greedy · Day 55",
            "problems": [
              {
                "id": "12979",
                "title": "기지국 설치",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "Summer/Winter Coding(~2018)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12979",
                "hint": "Summer/Winter Coding(~2018) · 정답률 59% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "68646",
                "title": "풍선 터트리기",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "월간 코드 챌린지 시즌1",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/68646",
                "hint": "월간 코드 챌린지 시즌1 · 정답률 47% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "12971",
                "title": "스티커 모으기(2)",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "Summer/Winter Coding(~2018)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12971",
                "hint": "Summer/Winter Coding(~2018) · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t5-ch4",
        "title": "Chapter 4. 동적계획법(DP) 심화",
        "lessons": [
          {
            "id": "t5-l8",
            "title": "Lesson 1. 상태 정의 DP (N으로 표현 등)",
            "subtitle": "DP · Day 56",
            "problems": [
              {
                "id": "42895",
                "title": "N으로 표현",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "동적계획법(Dynamic Programming)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42895",
                "hint": "동적계획법(Dynamic Programming) · 정답률 32% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "161988",
                "title": "연속 펄스 부분 수열의 합",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/161988",
                "hint": "연습문제 · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "131129",
                "title": "카운트 다운",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/131129",
                "hint": "연습문제 · 정답률 34% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t5-l9",
            "title": "Lesson 2. 카데인·원형 DP와 최적화",
            "subtitle": "DP · Day 57",
            "problems": [
              {
                "id": "138475",
                "title": "억억단을 외우자",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/138475",
                "hint": "연습문제 · 정답률 26% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "181186",
                "title": "아방가르드 타일링",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "연습문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181186",
                "hint": "연습문제 · 정답률 11% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "77486",
                "title": "다단계 칫솔 판매",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2021 Dev-Matching: 웹 백엔드 개발자(상반기)",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/77486",
                "hint": "2021 Dev-Matching: 웹 백엔드 개발자(상반기) · 정답률 48% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      },
      {
        "id": "t5-ch5",
        "title": "Chapter 5. 카카오 · 현대모비스 · PCCP Lv.3",
        "lessons": [
          {
            "id": "t5-l10",
            "title": "Lesson 1. 실전 최종 모의고사 — Set A",
            "subtitle": "Final · Day 58",
            "problems": [
              {
                "id": "92343",
                "title": "양과 늑대",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2022 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92343",
                "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 43% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "150367",
                "title": "표현 가능한 이진트리",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2023 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150367",
                "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 36% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "118669",
                "title": "등산코스 정하기",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2022 KAKAO TECH INTERNSHIP",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/118669",
                "hint": "2022 KAKAO TECH INTERNSHIP · 정답률 34% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t5-l11",
            "title": "Lesson 2. 실전 최종 모의고사 — Set B",
            "subtitle": "Final · Day 59",
            "problems": [
              {
                "id": "150366",
                "title": "표 병합",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2023 KAKAO BLIND RECRUITMENT",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150366",
                "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 32% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "389481",
                "title": "봉인된 주문",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2025 프로그래머스 코드챌린지 2차 예선",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/389481",
                "hint": "2025 프로그래머스 코드챌린지 2차 예선 · 정답률 30% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "258705",
                "title": "산 모양 타일링",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2024 KAKAO WINTER INTERNSHIP",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258705",
                "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 29% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          },
          {
            "id": "t5-l12",
            "title": "Lesson 3. 실전 최종 모의고사 — Set C",
            "subtitle": "Final · Day 60",
            "problems": [
              {
                "id": "258709",
                "title": "주사위 고르기",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "기본 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2024 KAKAO WINTER INTERNSHIP",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258709",
                "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 25% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "258707",
                "title": "n + 1 카드게임",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "연습 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "2024 KAKAO WINTER INTERNSHIP",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258707",
                "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 24% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              },
              {
                "id": "340210",
                "title": "[PCCP 기출문제] 4번 / 수식 복원하기",
                "level": "Lv.3",
                "difficulty": "Hard",
                "stage": "테스트 문제",
                "xp": 40,
                "estMinutes": 35,
                "category": "PCCP 기출문제",
                "url": "https://school.programmers.co.kr/learn/courses/30/lessons/340210",
                "hint": "PCCP 기출문제 · 정답률 23% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
              }
            ]
          }
        ]
      }
    ],
    "problems": [
      {
        "id": "43162",
        "title": "네트워크",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "깊이/너비 우선 탐색(DFS/BFS)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43162",
        "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 65% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "43163",
        "title": "단어 변환",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "깊이/너비 우선 탐색(DFS/BFS)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43163",
        "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 64% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "43164",
        "title": "여행경로",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "깊이/너비 우선 탐색(DFS/BFS)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43164",
        "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "87694",
        "title": "아이템 줍기",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "깊이/너비 우선 탐색(DFS/BFS)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/87694",
        "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 33% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "84021",
        "title": "퍼즐 조각 채우기",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "깊이/너비 우선 탐색(DFS/BFS)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/84021",
        "hint": "깊이/너비 우선 탐색(DFS/BFS) · 정답률 18% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "49189",
        "title": "가장 먼 노드",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "그래프",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/49189",
        "hint": "그래프 · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "49191",
        "title": "순위",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "그래프",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/49191",
        "hint": "그래프 · 정답률 46% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "132266",
        "title": "부대복귀",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/132266",
        "hint": "연습문제 · 정답률 53% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "150365",
        "title": "미로 탈출 명령어",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2023 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150365",
        "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 41% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42628",
        "title": "이중우선순위큐",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "힙(Heap)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42628",
        "hint": "힙(Heap) · 정답률 63% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42579",
        "title": "베스트앨범",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "해시",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42579",
        "hint": "해시 · 정답률 58% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42627",
        "title": "디스크 컨트롤러",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "힙(Heap)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42627",
        "hint": "힙(Heap) · 정답률 48% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12927",
        "title": "야근 지수",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12927",
        "hint": "연습문제 · 정답률 64% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12987",
        "title": "숫자 게임",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "Summer/Winter Coding(~2018)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12987",
        "hint": "Summer/Winter Coding(~2018) · 정답률 61% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "152995",
        "title": "인사고과",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/152995",
        "hint": "연습문제 · 정답률 47% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42861",
        "title": "섬 연결하기",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "탐욕법(Greedy)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42861",
        "hint": "탐욕법(Greedy) · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "43238",
        "title": "입국심사",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "이분탐색",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43238",
        "hint": "이분탐색 · 정답률 50% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "43236",
        "title": "징검다리",
        "level": "Lv.4",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "이분탐색",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/43236",
        "hint": "이분탐색 · 정답률 32% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12979",
        "title": "기지국 설치",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "Summer/Winter Coding(~2018)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12979",
        "hint": "Summer/Winter Coding(~2018) · 정답률 59% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "68646",
        "title": "풍선 터트리기",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "월간 코드 챌린지 시즌1",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/68646",
        "hint": "월간 코드 챌린지 시즌1 · 정답률 47% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "12971",
        "title": "스티커 모으기(2)",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "Summer/Winter Coding(~2018)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/12971",
        "hint": "Summer/Winter Coding(~2018) · 정답률 57% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "42895",
        "title": "N으로 표현",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "동적계획법(Dynamic Programming)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/42895",
        "hint": "동적계획법(Dynamic Programming) · 정답률 32% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "161988",
        "title": "연속 펄스 부분 수열의 합",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/161988",
        "hint": "연습문제 · 정답률 52% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "131129",
        "title": "카운트 다운",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/131129",
        "hint": "연습문제 · 정답률 34% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "138475",
        "title": "억억단을 외우자",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/138475",
        "hint": "연습문제 · 정답률 26% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "181186",
        "title": "아방가르드 타일링",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "연습문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/181186",
        "hint": "연습문제 · 정답률 11% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "77486",
        "title": "다단계 칫솔 판매",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2021 Dev-Matching: 웹 백엔드 개발자(상반기)",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/77486",
        "hint": "2021 Dev-Matching: 웹 백엔드 개발자(상반기) · 정답률 48% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "92343",
        "title": "양과 늑대",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2022 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/92343",
        "hint": "2022 KAKAO BLIND RECRUITMENT · 정답률 43% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "150367",
        "title": "표현 가능한 이진트리",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2023 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150367",
        "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 36% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "118669",
        "title": "등산코스 정하기",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2022 KAKAO TECH INTERNSHIP",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/118669",
        "hint": "2022 KAKAO TECH INTERNSHIP · 정답률 34% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "150366",
        "title": "표 병합",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2023 KAKAO BLIND RECRUITMENT",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/150366",
        "hint": "2023 KAKAO BLIND RECRUITMENT · 정답률 32% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "389481",
        "title": "봉인된 주문",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2025 프로그래머스 코드챌린지 2차 예선",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/389481",
        "hint": "2025 프로그래머스 코드챌린지 2차 예선 · 정답률 30% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "258705",
        "title": "산 모양 타일링",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2024 KAKAO WINTER INTERNSHIP",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258705",
        "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 29% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "258709",
        "title": "주사위 고르기",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "기본 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2024 KAKAO WINTER INTERNSHIP",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258709",
        "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 25% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "258707",
        "title": "n + 1 카드게임",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "연습 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "2024 KAKAO WINTER INTERNSHIP",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/258707",
        "hint": "2024 KAKAO WINTER INTERNSHIP · 정답률 24% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      },
      {
        "id": "340210",
        "title": "[PCCP 기출문제] 4번 / 수식 복원하기",
        "level": "Lv.3",
        "difficulty": "Hard",
        "stage": "테스트 문제",
        "xp": 40,
        "estMinutes": 35,
        "category": "PCCP 기출문제",
        "url": "https://school.programmers.co.kr/learn/courses/30/lessons/340210",
        "hint": "PCCP 기출문제 · 정답률 23% — C# 표준 컬렉션과 메서드로 깔끔하게 구현해 보세요."
      }
    ]
  }
];
