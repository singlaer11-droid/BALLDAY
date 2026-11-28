
import React, { useState } from "react";
import {
  View, Text, TextInput, ScrollView,
  TouchableOpacity, StyleSheet, SafeAreaView
} from "react-native";

const teams = [
  "KIA 타이거즈",
  "삼성 라이온즈",
  "LG 트윈스",
  "두산 베어스",
  "한화 이글스",
  "롯데 자이언츠",
  "SSG 랜더스",
  "KT 위즈",
  "NC 다이노스",
  "키움 히어로즈"
];

const players = [
  { name: "김도영", team: "KIA 타이거즈", position: "내야수" },
  { name: "양현종", team: "KIA 타이거즈", position: "투수" },
  { name: "나성범", team: "KIA 타이거즈", position: "외야수" },
  { name: "박재현", team: "KIA 타이거즈", position: "외야수" }
];

export default function App() {
  const [page, setPage] = useState("홈");
  const [search, setSearch] = useState("");
  const [team, setTeam] = useState("KIA 타이거즈");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    "BALLDAY에 오신 걸 환영합니다!",
    "오늘도 야구 보러 가자 ⚾"
  ]);

  const Card = ({ children }: any) => (
    <View style={styles.card}>{children}</View>
  );

  const renderPage = () => {
    switch (page) {
      case "경기":
        return (
          <>
            <Text style={styles.heading}>경기 일정 및 결과</Text>
            <Card>
              <Text style={styles.match}>KIA VS 삼성</Text>
              <Text style={styles.muted}>18:30 · 경기 정보 예시</Text>
            </Card>
            <Card>
              <Text style={styles.match}>LG VS 두산</Text>
              <Text style={styles.muted}>18:30 · 경기 정보 예시</Text>
            </Card>
            <Text style={styles.heading}>내일의 선발투수</Text>
            <Card>
              <Text style={styles.match}>선발투수 발표 대기</Text>
            </Card>
          </>
        );

      case "선수":
        return (
          <>
            <Text style={styles.heading}>선수 검색</Text>
            <TextInput
              style={styles.input}
              placeholder="선수 이름 검색"
              placeholderTextColor="#999"
              value={search}
              onChangeText={setSearch}
            />
            {players
              .filter(p => p.name.includes(search))
              .map(p => (
                <Card key={p.name}>
                  <Text style={styles.match}>{p.name}</Text>
                  <Text style={styles.muted}>
                    {p.team} · {p.position}
                  </Text>
                </Card>
              ))}
          </>
        );

      case "커뮤니티":
        return (
          <>
            <Text style={styles.heading}>팬 커뮤니티</Text>
            <ScrollView horizontal>
              {teams.map(t => (
                <TouchableOpacity
                  key={t}
                  style={[
                    styles.teamButton,
                    team === t && styles.selected
                  ]}
                  onPress={() => setTeam(t)}
                >
                  <Text style={styles.white}>{t}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <Text style={styles.heading}>{team}</Text>
            <TextInput
              style={styles.input}
              placeholder="응원 메시지 입력"
              placeholderTextColor="#999"
              value={message}
              onChangeText={setMessage}
            />
            <TouchableOpacity
              style={styles.action}
              onPress={() => {
                if (!message.trim()) return;
                setMessages([message.trim(), ...messages]);
                setMessage("");
              }}
            >
              <Text style={styles.white}>글 등록</Text>
            </TouchableOpacity>
            {messages.map((m, i) => (
              <Card key={i}>
                <Text style={styles.white}>{m}</Text>
              </Card>
            ))}
          </>
        );

      case "응원가":
        return (
          <>
            <Text style={styles.heading}>선수 응원가</Text>
            {["김도영", "양현종", "나성범"].map(name => (
              <Card key={name}>
                <Text style={styles.match}>{name}</Text>
                <Text style={styles.muted}>응원가 정보 준비 중</Text>
              </Card>
            ))}
          </>
        );

      default:
        return (
          <>
            <Text style={styles.heading}>오늘도 야구와 함께 ⚾</Text>
            <Card>
              <Text style={styles.brand}>BALLDAY</Text>
              <Text style={styles.white}>
                BASEBALL, EVERY DAY.
              </Text>
              <Text style={styles.muted}>
                매일 야구를 즐기는 공간
              </Text>
            </Card>
            <Text style={styles.heading}>오늘의 경기</Text>
            <Card>
              <Text style={styles.match}>KIA VS 삼성</Text>
              <Text style={styles.muted}>경기 일정 예시</Text>
            </Card>
            <Text style={styles.heading}>내일의 선발투수</Text>
            <Card>
              <Text style={styles.match}>선발투수 확인하기</Text>
            </Card>
          </>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>
          BALL<Text style={{color: "#F04452"}}>DAY</Text>
        </Text>
        <Text style={styles.muted}>BASEBALL EVERY DAY</Text>
      </View>

      <ScrollView style={styles.body}>
        {renderPage()}
      </ScrollView>

      <View style={styles.navigation}>
        {["홈", "경기", "선수", "커뮤니티", "응원가"].map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setPage(item)}
          >
            <Text style={[
              styles.navText,
              page === item && styles.activeText
            ]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101827"
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: "#29364A"
  },
  brand: {
    fontSize: 30,
    fontWeight: "900",
    color: "white"
  },
  body: {
    flex: 1,
    padding: 18
  },
  heading: {
    color: "white",
    fontSize: 21,
    fontWeight: "bold",
    marginVertical: 15
  },
  card: {
    backgroundColor: "#1B293D",
    padding: 18,
    borderRadius: 15,
    marginBottom: 12
  },
  match: {
    color: "white",
    fontSize: 19,
    fontWeight: "bold"
  },
  muted: {
    color: "#A5B1C2",
    marginTop: 7
  },
  white: {
    color: "white"
  },
  input: {
    backgroundColor: "#1B293D",
    color: "white",
    padding: 15,
    borderRadius: 12,
    marginVertical: 10
  },
  teamButton: {
    backgroundColor: "#29364A",
    padding: 12,
    borderRadius: 10,
    marginRight: 8
  },
  selected: {
    backgroundColor: "#C52F43"
  },
  action: {
    backgroundColor: "#E33B4B",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15
  },
  navigation: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 17,
    backgroundColor: "#182438"
  },
  navText: {
    color: "#8D9AAF",
    fontWeight: "bold",
    fontSize: 12
  },
  activeText: {
    color: "#F04452"
  }
});
