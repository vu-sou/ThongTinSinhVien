import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MyApp() {
  const students = [
    {
      id: '1',
      name: 'Lương Hoàng Vũ',
      mssv: '23103091',
      ngaysinh: '01/11/2005',
      lop: 'CNTT K23',
      diachi: 'Đắk Lắk',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>THÔNG TIN SINH VIÊN</Text>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.info}>
              Họ và tên: {item.name}
            </Text>

            <Text style={styles.info}>
              MSSV: {item.mssv}
            </Text>

            <Text style={styles.info}>
              Ngày sinh: {item.ngaysinh}
            </Text>

            <Text style={styles.info}>
              Lớp: {item.lop}
            </Text>

            <Text style={styles.info}>
              Địa chỉ: {item.diachi}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  card: {
    padding: 25,
    borderWidth: 1,
    borderRadius: 10,
    minWidth: 350,
  },

  info: {
    fontSize: 18,
    marginBottom: 12,
  },
});