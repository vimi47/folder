var app=angular.module('myapp',[]);
app.service("studentservice",function($http){
    var apiurl="http://localhost:3000/students"
    this.add=function(name,age,course){
        return $http.post(apiurl,({name,age,course}));
    };
    this.display=function(){
        return $http.get(apiurl);
    }
    this.remove=function(name){
        return $http.delete("http://localhost:3000/students/"+(name));
    }
this.edit = function(name, updatedData) {
    return $http.put("http://localhost:3000/students/" + name, updatedData);
};
});
app.controller("mycontroller",function($scope,studentservice){
    $scope.showlist=false;
    $scope.submit=function(){
        studentservice.add($scope.name,$scope.age,$scope.course).then(function(){
            $scope.name = "";
            $scope.age= "";
            $scope.course= "";
        });
    };
    $scope.list=function(){
        studentservice.display().then(function(response){
        $scope.students=response.data;
        $scope.showlist=true;
    });
};
$scope.deletestudent=function(name){
    studentservice.remove(name).then(function() {
        alert("Student deleted successfully!");
        $scope.list();
    });
};
$scope.editStudent = function(student) {
    var newAge = prompt("Enter new age:", student.age);
    var newCourse = prompt("Enter new course:", student.course);
    if(newAge !== null && newCourse !== null) {
        studentservice.edit(student.name, { age: newAge, course: newCourse })
        .then(function() {
            alert("Student updated successfully!");
            $scope.list();
        });
    }
};
});
