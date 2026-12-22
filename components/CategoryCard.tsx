import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type Props = {
  icon: string;
  title: string;
  onPress?: () => void;
};

export default function CategoryCard({ icon, title, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.text}>
        {icon} {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#222',
    borderRadius: 16,
    paddingVertical: 25,
    alignItems: 'center',
    marginBottom: 15,
  },

  icon: {
    fontSize: 34,
  },

  text: {
    color: 'white',
    fontSize: 18,
    marginTop: 10,
    fontWeight: '600',
  },
});