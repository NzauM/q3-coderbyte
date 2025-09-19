def GameChallenge(strArr):
    spaces = {3, 7}

        # check out possible wins
    def possible_wins(board, player):
        if (board[0] == player and board[1] == player and board[2] == player) or \
           (board[4] == player and board[5] == player and board[6] == player) or \
           (board[8] == player and board[9] == player and board[10] == player):
            return True
        if (board[0] == player and board[4] == player and board[8] == player) or \
           (board[1] == player and board[5] == player and board[9] == player) or \
           (board[2] == player and board[6] == player and board[10] == player):
            return True
        if (board[0] == player and board[5] == player and board[10] == player) or \
           (board[2] == player and board[5] == player and board[8] == player):
            return True
        return False

    for i in range(len(strArr)):
        if i in spaces:
            continue
        if strArr[i] == '-':
            # Try placing 'X'
            score = strArr.copy()
            score[i] = 'X'
            if possible_wins(score, 'X'):
                return i
            # Try placing 'O'
            score = strArr.copy()
            score[i] = 'O'
            if possible_wins(score, 'O'):
                return i
    return -1

print(GameChallenge(["X","O","X","< >","-","O","O","< >","X","X","O"]))